#!/usr/bin/env node
// Build the personal site from site.md into _site for GitHub Pages.

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const marked = require("marked");
const yaml = require("js-yaml");

const ROOT = __dirname;
const SITE_MD = path.join(ROOT, "site.md");
const DATA_DIR = path.join(ROOT, "data");
const OUT_DIR = path.join(ROOT, "_site");
const CSS_FILE = path.join(ROOT, "assets", "css", "site.css");
const ASSETS_DIR = path.join(ROOT, "assets");

function e(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function urlFor(sectionId) {
  return sectionId === "home" ? "/" : `/${sectionId}/`;
}

function assetUrl(value) {
  const cleaned = String(value ?? "").trim();
  if (!cleaned) return "";
  return cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
}

function iconSvg(name) {
  const icons = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>',
    research: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h7M9 16h7"/></svg>',
    speaking: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v3"/><path d="M10 5h4v2h-4z"/><path d="M5 7h14v2H5z"/><path d="M7 9v9h10V9"/><path d="M5 18h14v3H5z"/></svg>',
    voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M6 11v1a6 6 0 0 0 12 0v-1"/><path d="M12 18v3"/></svg>',
    spirit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c-2 2-3 5-3 8 0 2.5 1.5 4 3 5 1.5-1 3-2.5 3-5 0-3-1-6-3-8z"/><path d="M12 16c-3 1-5 3-5 6 0 0 2-1 5-1s5 1 5 1c0-3-2-5-5-6z"/><path d="M6 16c-2 0-4 2-4 4s1 3 2 4"/><path d="M18 16c2 0 4 2 4 4s-1 3-2 4"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg>',
    model: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    tutoring: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  };
  return icons[name] || icons.research;
}

function readSite() {
  const text = fs.readFileSync(SITE_MD, "utf8");
  const match = text.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)([\s\S]*)$/);
  if (!match) throw new Error("site.md: missing YAML frontmatter");
  const frontmatter = yaml.load(match[1]) || {};
  return { frontmatter, body: match[2] };
}

const COMPONENT_RE = /^::: ([A-Za-z0-9_-]+)[ \t]*\n([\s\S]*?)^:::[ \t]*$/gm;

function extractComponents(body) {
  const components = [];
  const replaced = body.replace(COMPONENT_RE, (_match, name, raw) => {
    const index = components.length;
    components.push([name, raw]);
    return `<!--COMPONENT:${index}-->`;
  });
  return { body: replaced, components };
}

function parseComponent(raw) {
  const text = raw.trim();
  if (!text) return [];
  try {
    const data = yaml.load(text);
    return Array.isArray(data) ? data : [data];
  } catch (_error) {
    try {
      const data = JSON.parse(text);
      return Array.isArray(data) ? data : [data];
    } catch (_error) {
      return {};
    }
  }
}

const SECTION_RE =
  /<!--\s*id:\s*([A-Za-z0-9_-]+)\s*-->\s*\n##\s+([\s\S]*?)\s*\n([\s\S]*?)(?=\n<!--\s*id:\s*|$)/;

function parseSections(body) {
  const sections = {};
  // The global regex is used below; this placeholder keeps the intent explicit.
  const regex = new RegExp(SECTION_RE.source, "g");
  let matchPart;
  while ((matchPart = regex.exec(body)) !== null) {
    const sectionId = matchPart[1].trim();
    const title = matchPart[2].trim();
    const content = matchPart[3];
    sections[sectionId] = { title, content };
  }
  return sections;
}

function formatDate(value) {
  if (!value) return "not yet available";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function mdHtml(markdown) {
  return marked.parse(String(markdown));
}

function summarizeOrcidWork(summary) {
  const titleBlock = summary.title || {};
  const titleValue = titleBlock.title || {};
  const title = typeof titleValue === "object" ? titleValue.value || "" : titleValue || "";
  const dateBlock = summary["publication-date"] || {};
  const year = (dateBlock.year || {}).value || "";
  const journalBlock = summary["journal-title"] || {};
  const journal = typeof journalBlock === "object" ? journalBlock.value || "" : "";
  const workIdBlock = summary["work-id"] || {};
  const workId = typeof workIdBlock === "object" ? workIdBlock.value || "" : "";
  const rawUrl = summary.url || (workId ? `https://orcid.org/${workId}` : "");
  const url = typeof rawUrl === "string" ? rawUrl : rawUrl?.value || "";
  const normalizedUrl = String(url || "").replace(/^http:\/\/dx\.doi\.org\//, "https://doi.org/");
  return {
    title: String(title || ""),
    year: String(year || ""),
    type: String(summary.type || ""),
    venue: String(journal || ""),
    url: normalizedUrl,
  };
}

function summarizeOrcidPeerReview(summary) {
  const orgBlock = summary["convening-organization"] || {};
  const orgName = typeof orgBlock === "object" ? (orgBlock.name || "") : String(orgBlock || "");
  const reviewGroupId = summary["review-group-id"] || "";
  const journal = reviewGroupId.replace(/^issn:/i, "") || orgName || "Peer review";
  const dateBlock = summary["completion-date"] || {};
  const year = (dateBlock.year || {}).value || "";
  const reviewType = summary["review-type"] || "";
  const role = summary["reviewer-role"] || "";
    const rawUrl = summary["review-url"] || "";
    const url = typeof rawUrl === "string" ? rawUrl : rawUrl?.value || "";
    const normalizedUrl = String(url || "").replace(/^http:\/\/dx\.doi\.org\//, "https://doi.org/");
    const issnUrl = reviewGroupId.replace(/^issn:/i, "");
    const issnUrlFull = issnUrl ? `https://portal.issn.org/resource/ISSN/${issnUrl}` : "";
    const fullUrl = normalizedUrl || issnUrlFull || "";
    const title = orgName || journal || "Peer review";
  return {
    title: String(title || ""),
    year: String(year || ""),
    type: String(reviewType || ""),
    venue: String(journal || ""),
    url: fullUrl,
    reviewType: String(reviewType || ""),
    role: String(role || ""),
  };
}

async function fetchOrcidWorks(orcidId, token) {
  const headers = {
    Accept: "application/json",
    "User-Agent": "the-pezman-site/1.0 (+https://the-pezman.github.io/)",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`https://pub.orcid.org/v3.0/${encodeURIComponent(orcidId)}/works`, { headers });
  if (!response.ok) throw new Error(`ORCID works HTTP ${response.status}`);
  const payload = await response.json();
  const works = [];
  for (const group of payload.group || []) {
    for (const summary of group["work-summary"] || []) {
      const work = summarizeOrcidWork(summary);
      if (work.title) works.push(work);
    }
  }
  works.sort((a, b) =>
    String(b.year || "").localeCompare(String(a.year || "")) || a.title.localeCompare(b.title)
  );
  return works;
}

async function fetchOrcidPeerReviews(orcidId, token) {
  const headers = {
    Accept: "application/json",
    "User-Agent": "the-pezman-site/1.0 (+https://the-pezman.github.io/)",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  async function extractReviews(payload) {
    const reviews = [];
    for (const group of payload.group || []) {
      let summaries = group["peer-review-summary"] || [];
      if (summaries.length === 0 && Array.isArray(group["peer-review-group"])) {
        for (const pg of group["peer-review-group"]) {
          summaries = summaries.concat(pg["peer-review-summary"] || []);
        }
      }
      for (const summary of summaries) {
        const review = summarizeOrcidPeerReview(summary);
        if (review.title) reviews.push(review);
      }
    }
    return reviews;
  }

  try {
    const response = await fetch(
      `https://pub.orcid.org/v3.0/${encodeURIComponent(orcidId)}/peer-review`,
      { headers }
    );
    if (response.ok) {
      const payload = await response.json();
      const reviews = await extractReviews(payload);
      reviews.sort((a, b) =>
        String(b.year || "").localeCompare(String(a.year || "")) || a.title.localeCompare(b.title)
      );
      if (reviews.length > 0) return reviews;
    }
  } catch (_err) {
    // Fall through to full record endpoint
  }

  try {
    const response = await fetch(
      `https://pub.orcid.org/v3.0/${encodeURIComponent(orcidId)}`,
      { headers }
    );
    if (!response.ok) throw new Error(`ORCID record HTTP ${response.status}`);
    const payload = await response.json();
    const acts = payload["activities-summary"] || {};
    const pr = acts["peer-reviews"] || {};
    const reviews = await extractReviews(pr);
    reviews.sort((a, b) =>
      String(b.year || "").localeCompare(String(a.year || "")) || a.title.localeCompare(b.title)
    );
    return reviews;
  } catch (_err) {
    return [];
  }
}

async function fetchOrcid(fm, data) {
  const orcidId = String((data && data.id) || fm.orcid || "").trim();
  if (!orcidId) {
    return { works: [], fetched_at: null, cached: false, error: "missing_orcid_id" };
  }
  const cachePath = path.join(DATA_DIR, "orcid.json");
  let cache = {};
  if (fs.existsSync(cachePath)) {
    try {
      cache = JSON.parse(fs.readFileSync(cachePath, "utf8"));
    } catch (_error) {
      cache = {};
    }
  }
  const clientId = (process.env.ORCID_CLIENT_ID || "").trim();
  const clientSecret = (process.env.ORCID_CLIENT_SECRET || "").trim();
try {
    let works;
    let reviews;
    if (clientId && clientSecret) {
      const tokenResponse = await fetch("https://orcid.org/oauth/token", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
        },
        body: "grant_type=client_credentials&scope=/read-public",
      });
      if (!tokenResponse.ok) throw new Error(`ORCID token HTTP ${tokenResponse.status}`);
      const tokenPayload = await tokenResponse.json();
      works = await fetchOrcidWorks(orcidId, tokenPayload.access_token);
      try {
        reviews = await fetchOrcidPeerReviews(orcidId, tokenPayload.access_token);
      } catch (_reviewError) {
        reviews = [];
      }
    } else {
      works = await fetchOrcidWorks(orcidId, null);
      try {
        reviews = await fetchOrcidPeerReviews(orcidId, null);
      } catch (_reviewError) {
        reviews = [];
      }
    }
    const result = {
      orcid_id: orcidId,
      fetched_at: new Date().toISOString(),
      works,
      reviews,
      total: works.length,
      cached: false,
    };
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(cachePath, `${JSON.stringify(result, null, 2)}\n`, "utf8");
    return result;
  } catch (error) {
    const result = { ...cache, orcid_id: orcidId, cached: true, error: error.message };
    return result;
  }
}

function renderTimeline(data) {
  if (!Array.isArray(data)) return '<p class="component-error">Timeline expects a list.</p>';
  const items = data
    .filter((entry) => entry && typeof entry === "object")
    .map((entry) => {
      const title = e(entry.title || entry.role || "");
      const org = e(entry.org || entry.event || "");
      const location = e(entry.location || "");
      const meta = [org, location].filter(Boolean).join(" · ");
      const description = entry.description ? mdHtml(entry.description) : "";
      const url = entry.url || "";
      const link = url ? `<a class="text-link" href="${e(url)}">View details <span>→</span></a>` : "";
      const videoUrl = String(entry.video || "").trim();
      const videoId = videoUrl.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)?.[1] || "";
      const video = videoId
        ? `<div class="video-embed"><iframe src="https://www.youtube.com/embed/${videoId}" title="${title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`
        : "";
      if (video) {
        return `<li class="audio-item">
  <div class="audio-head">
    <h3>${title}</h3>
    ${video}
    ${entry.duration ? `<span class="audio-duration">${e(entry.duration)}</span>` : ""}
  </div>
  ${meta ? `<p class="audio-meta">${meta}</p>` : ""}
  ${description}${entry.url ? `<a class="text-link" href="${e(entry.url)}">View details <span>→</span></a>` : ""}
</li>`;
      }
      return `<li class="timeline-item">
  ${entry.year ? `<time class="timeline-year">${e(entry.year)}</time>` : ""}
  <div class="timeline-body">
    ${title ? `<h3>${title}</h3>` : ""}
    ${meta ? `<p class="timeline-meta">${meta}</p>` : ""}
    ${description}${link}
  </div>
</li>`;
    });
  return `<ol class="timeline">${items.join("")}</ol>`;
}

function renderFeatured(data) {
  if (!data || typeof data !== "object") return '<p class="component-error">Featured talk expects an object.</p>';
  const title = e(data.title || "");
  const meta = [data.event || "", data.date || ""].filter(Boolean).join(" · ");
  const description = data.description ? mdHtml(data.description) : "";
  const url = data.url || "";
  const link = url ? `<a class="btn btn-primary" href="${e(url)}">Talk details <span>→</span></a>` : "";
  return (
    '<article class="featured-talk">' +
    '<div class="featured-copy">' +
    (title ? `<h3>${title}</h3>` : "") +
    (meta ? `<p class="timeline-meta">${e(meta)}</p>` : "") +
    `${description}${link}` +
    "</div>" +
    '<div class="featured-visual" aria-hidden="true">' +
    iconSvg("speaking") +
    "</div></article>"
  );
}

function humanizeType(type) {
  const labels = {
    "journal-article": "Journal Article",
    "conference-paper": "Conference Paper",
    "book": "Book",
    "book-chapter": "Book Chapter",
    "chapter": "Book Chapter",
    "dissertation": "Dissertation",
    "thesis": "Thesis",
    "artwork": "Artwork",
    "preprint": "Preprint",
    "other": "Other",
    "review": "Peer Review",
  };
  const key = String(type || "").toLowerCase();
  if (labels[key]) return labels[key];
  return String(type || "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function titleCase(value) {
  return String(value || "").replace(/\b\w/g, (char) => char.toUpperCase());
}

async function renderOrcid(fm, data) {
  const content = Array.isArray(data) && data.length ? data[0] : data || {};
  const orcidId = String(content.id || fm.orcid || "");
  const maxItems = Number(content.max || fm.orcid_max || 12);
  const result = await fetchOrcid(fm, content);
  const works = result.works || [];
  const reviews = result.reviews || [];
  const fetchedAt = result.fetched_at;
  const cached = Boolean(result.cached);
  const error = result.error;
  const statusBits = [];
  if (fetchedAt) statusBits.push(`Updated ${formatDate(fetchedAt)}`);
  else if (cached) statusBits.push("Cached data");
  else statusBits.push("No cached data yet");
  if (cached && error) statusBits.push("Live fetch unavailable");

  const allItems = [];
  works.forEach((work) => {
    const meta = [humanizeType(work.type), work.venue].filter(Boolean).join(" · ");
    allItems.push({
      title: work.title,
      year: work.year,
      html: renderEntryItem({ title: work.title, year: work.year, meta, url: work.url, linkLabel: "View publication" }),
    });
  });
  reviews.forEach((review) => {
    const venue = review.venue && /^\d{4}-\d{3}[-\dX]$/.test(review.venue) ? `ISSN ${review.venue}` : review.venue;
    const meta = [humanizeType(review.type), venue, titleCase(review.role)].filter(Boolean).join(" · ");
    allItems.push({
      title: review.title,
      year: review.year,
      html: renderEntryItem({ title: review.title, year: review.year, meta, url: review.url, linkLabel: "View journal" }),
    });
  });
  allItems.sort((a, b) => String(b.year || "").localeCompare(String(a.year || "")) || a.title.localeCompare(b.title));
  const itemsHtml = allItems.slice(0, maxItems).map((item) => item.html).join("");
  const totalShown = allItems.slice(0, maxItems).length;
  const emptyMsg = totalShown === 0 ? '<li class="entry-empty">No public academic works or peer reviews are available on this ORCID record yet.</li>' : "";
  return (
    '<section class="orcid-block">' +
    '<div class="section-heading">' +
    "<div><h2>Academic writing</h2></div>" +
    `<div class="orcid-meta"><p class="orcid-status orcid-status-inline">${e(statusBits.join(" · "))}</p><p class="orcid-link"><a href="https://orcid.org/${e(orcidId)}" target="_blank" rel="noopener noreferrer">View full ORCID record <span>→</span></a></p></div>` +
    "</div>" +
    `<ol class="entry-list">${itemsHtml}${emptyMsg}</ol>` +
    "</section>"
  );
}

function renderEntryItem({ title, year, meta, description, url, linkLabel }) {
  const titleHtml = e(title || "");
  const yearHtml = e(year || "");
  const metaHtml = meta ? `<p class="entry-meta">${e(meta)}</p>` : "";
  const descriptionHtml = description ? `<div class="entry-desc">${description}</div>` : "";
  const link = url
    ? `<a class="text-link entry-link" href="${e(url)}">${e(linkLabel || "Read more")} <span>→</span></a>`
    : "";
  return `<li class="entry-item">
  <div class="entry-head">
    <h3>${titleHtml}</h3>
    <span class="entry-date">${yearHtml}</span>
  </div>
  ${metaHtml}
  ${descriptionHtml}
  ${link}
</li>`;
}

function renderWriting(data) {
  if (!Array.isArray(data)) return '<p class="component-error">Writing list expects a list.</p>';
  const entries = data.filter((entry) => entry && typeof entry === "object");
  entries.sort((a, b) => String(b.year || "").localeCompare(String(a.year || "")));
  const items = entries.map((entry) => {
    const description = entry.description ? mdHtml(entry.description) : "";
    return renderEntryItem({
      title: entry.title || "",
      year: entry.year || "",
      meta: "",
      description,
      url: entry.url || "",
      linkLabel: "Read more",
    });
  });
  return `<ol class="entry-list">${items.join("")}</ol>`;
}

function renderReview(data) {
  if (!Array.isArray(data)) return '<p class="component-error">Review list expects a list.</p>';
  const entries = data.filter((entry) => entry && typeof entry === "object");
  entries.sort((a, b) => String(b.year || "").localeCompare(String(a.year || "")));
  const items = entries.map((entry) => {
    const venue = entry.venue || "";
    const role = entry.role || "";
    const description = entry.description ? mdHtml(entry.description) : "";
    const meta = [venue, role].filter(Boolean).join(" · ");
    return renderEntryItem({
      title: entry.title || "",
      year: entry.year || "",
      meta,
      description,
      url: entry.url || "",
      linkLabel: "View review",
    });
  });
  return `<ol class="entry-list">${items.join("")}</ol>`;
}

function audioDuration(src) {
  const clean = String(src || "").replace(/^\/+/, "");
  const candidates = [path.join(ROOT, clean), path.join(OUT_DIR, clean)];
  const filePath = candidates.find((p) => fs.existsSync(p));
  if (!filePath) return "";
  try {
    const out = execSync(
      `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${filePath}"`,
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    const seconds = parseFloat(out);
    if (!isFinite(seconds)) return "";
    const m = Math.floor(seconds / 60);
    const s = Math.round(seconds % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  } catch (error) {
    return "";
  }
}

function renderAudio(data) {
  if (!Array.isArray(data)) return '<p class="component-error">Audio list expects a list.</p>';
  const items = data
    .filter((entry) => entry && typeof entry === "object")
    .map((entry) => {
      const title = e(entry.title || "");
      const src = e(assetUrl(entry.src || "assets/audio/placeholder.wav"));
      const duration = e(entry.duration || audioDuration(entry.src || "assets/audio/placeholder.wav"));
      const role = e(entry.role || "");
      const credits = e(entry.credits || "");
      const transcript = entry.transcript ? mdHtml(entry.transcript) : "";
      const details = transcript ? `<details><summary>Transcript</summary>${transcript}</details>` : "";
      const metaParts = [credits, role].filter(Boolean);
      const metaHtml = metaParts.length ? `<p class="audio-meta">${metaParts.join(", ")}</p>` : "";
      return `<li class="audio-item">
  <div class="audio-head">
    <h3>${title}</h3>
    <audio controls preload="none" src="${src}"></audio>
    ${duration ? `<span class="audio-duration">${duration}</span>` : ""}
  </div>
  ${metaHtml}
  ${details}
</li>`;
    });
  return `<ol class="audio-list">${items.join("")}</ol>`;
}

function renderVideos(data) {
  if (!Array.isArray(data)) return '<p class="component-error">Video list expects a list.</p>';
  const items = data
    .filter((entry) => entry && typeof entry === "object")
    .map((entry) => {
      const title = e(entry.title || "");
      const url = String(entry.url || "").trim();
      const id = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)?.[1] || "";
      const embed = id
        ? `<div class="video-embed"><iframe src="https://www.youtube.com/embed/${id}" title="${title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`
        : `<p class="component-error">Invalid YouTube URL.</p>`;
      return `<li class="video-item">${title ? `<h3>${title}</h3>` : ""}${embed}</li>`;
    });
  return `<ol class="video-list">${items.join("")}</ol>`;
}

function renderGallery(data) {
  if (!Array.isArray(data)) return '<p class="component-error">Gallery expects a list.</p>';
  const items = data
    .filter((entry) => entry && typeof entry === "object")
    .map((entry) => {
      const src = e(assetUrl(entry.src || ""));
      const alt = e(entry.alt || "");
      const caption = e(entry.caption || "");
      const full = e(assetUrl(entry.full || entry.src || src));
      return `<figure class="gallery-item">
  <a class="gallery-link" href="${full}" data-full="${full}" data-caption="${caption}">
    <img src="${src}" alt="${alt}" loading="lazy" width="800" height="600">
  </a>
  ${caption ? `<figcaption>${caption}</figcaption>` : ""}
</figure>`;
    });
  return `<div class="gallery-grid">${items.join("")}</div>`;
}

function renderSubjects(data) {
  if (!Array.isArray(data)) return '<p class="component-error">Subjects expects a list.</p>';
  const items = data
    .filter((entry) => entry && typeof entry === "object")
    .map((entry) => {
      const subject = e(entry.subject || entry.name || "");
      const years = entry.years;
      const yearsLabel = years != null && years !== "" ? `${e(years)} ${Number(years) === 1 ? "year" : "years"}` : "";
      return `<li class="subject-item">
  <span class="subject-name">${subject}</span>
  ${yearsLabel ? `<span class="subject-years">${yearsLabel}</span>` : ""}
</li>`;
    });
  return `<ul class="subject-list">${items.join("")}</ul>`;
}

function renderTestimonials(data) {
  if (!Array.isArray(data)) return '<p class="component-error">Testimonials expects a list.</p>';
  const items = data
    .filter((entry) => entry && typeof entry === "object")
    .map((entry) => {
      const quote = e(entry.quote || "");
      const author = e(entry.author || "");
      const role = e(entry.role || "");
      return `<blockquote class="testimonial">
  <p>${quote}</p>
  ${author ? `<footer>— ${author}${role ? `, ${role}` : ""}</footer>` : ""}
</blockquote>`;
    });
  return `<div class="testimonial-list">${items.join("")}</div>`;
}

function renderTechniques(data) {
  if (!Array.isArray(data)) return '<p class="component-error">Technique list expects a list.</p>';
  const items = data
    .filter((entry) => entry && typeof entry === "object")
    .map((entry) => {
      const name = e(entry.name || "");
      const description = entry.description ? mdHtml(entry.description) : "";
      const tags = (entry.tags || []).filter(Boolean).map((tag) => `<span>${e(tag)}</span>`).join("");
      const tagList = tags ? `<p class="tag-list">${tags}</p>` : "";
      return `<li class="technique-item">
  <div><h3>${name}</h3>${description}</div>
  ${tagList}
</li>`;
    });
  return `<ol class="technique-list">${items.join("")}</ol>`;
}

function faviconLink(href, label, favicon, fallback) {
  const src = favicon ? e(assetUrl(favicon)) : "";
  const img = src ? `<img src="${src}" alt="" width="48" height="48">` : fallback;
  const mask = src
    ? `<span class="icon-mask" style="mask-image:url('${src}');-webkit-mask-image:url('${src}');"></span>`
    : "";
  return `<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${e(label)}" class="footer-icon-link">${img}${mask}</a>`;
}

class Builder {
  constructor(fm, sections, components) {
    this.fm = fm;
    this.sections = sections;
    this.components = components;
    this.baseUrl = `${String(fm.base_url || "https://the-pezman.github.io/").replace(/\/+$/, "")}/`;
  }

  async renderComponent(name, data) {
    if (name === "timeline") return renderTimeline(data);
    if (name === "featured") return renderFeatured(data);
    if (name === "orcid") return renderOrcid(this.fm, data);
    if (name === "writing") return renderWriting(data);
    if (name === "review") return renderReview(data);
    if (name === "audio") return renderAudio(data);
    if (name === "gallery") return renderGallery(data);
    if (name === "videos") return renderVideos(data);
    if (name === "techniques") return renderTechniques(data);
    if (name === "subjects") return renderSubjects(data);
    if (name === "testimonials") return renderTestimonials(data);
    return `<p class="component-error">Unsupported component: ${e(name)}</p>`;
  }

  async renderContent(content) {
    const parts = content.split(/(<!--COMPONENT:\d+-->)/);
    const output = [];
    for (const part of parts) {
      const match = part.match(/^<!--COMPONENT:(\d+)-->$/);
      if (match) {
        const index = Number(match[1]);
        const [name, raw] = this.components[index];
        output.push(await this.renderComponent(name, parseComponent(raw)));
      } else {
        output.push(marked.parse(part));
      }
    }
    return output.join("\n");
  }

  renderIndex() {
    const sections = this.fm.sections
      .filter((section) => section.visible !== false && section.id !== "home")
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    const cards = sections.map((section, index) => {
      const icon = iconSvg(section.icon || "research");
      return `<a class="index-card" href="${urlFor(section.id)}">
  <div class="index-card-top">
    <span class="index-num">${String(index + 1).padStart(2, "0")}</span>
    <span class="index-icon" data-reveal>${icon}</span>
  </div>
  <h2>${e(section.title || "")}</h2>
  <p>${e(section.description || "")}</p>
  <span class="index-arrow" aria-hidden="true">→</span>
</a>`;
    });
    return `<div class="index-grid">${cards.join("")}</div>`;
  }

  renderContact() {
    const endpoint = process.env.FORMSPREE_ENDPOINT || this.fm.form_endpoint || "";
    const form = endpoint
      ? `<form class="contact-form" action="${e(endpoint)}" method="POST">
  <div class="form-row">
    <label>Name <input type="text" name="name" autocomplete="name" required></label>
    <label>Email <input type="email" name="email" autocomplete="email" required></label>
  </div>
  <label>Message <textarea name="message" rows="6" required></textarea></label>
  <label class="consent"><input type="checkbox" name="consent" required> I consent to being contacted about this message.</label>
  <button class="btn btn-primary" type="submit">Send message</button>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>`
      : '<div class="contact-notice"><p>The contact form is temporarily unavailable. Please try again later.</p></div>';
    return `<div class="contact-inner">
  <div class="contact-copy"><h2>Get in touch</h2><p>For collaborations, press, speaking, or project inquiries, send a message.</p></div>
  <div class="contact-form-wrap">
    ${form}
  </div>
</div>`;
  }

  renderHeader(activeId, sections) {
    const nav = sections
      .map(
        (section) =>
          `<a class="nav-link${section.id === activeId ? " is-active" : ""}" href="${urlFor(section.id)}">${e(section.title || "")}</a>`
      )
      .join("");
    const nameParts = String(this.fm.name || "[Your Name]").trim().split(/\s+/);
    const firstName = e(nameParts[0] || "");
    const lastName = e(nameParts[nameParts.length - 1] || "");
    return `<header class="site-header">
  <div class="header-inner">
    <a class="wordmark" href="/">${firstName}<img src="${e(assetUrl("assets/images/pez.png"))}" alt="" class="wordmark-img" height="40">${lastName}</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">Menu</button>
    <nav class="nav" id="primary-nav" aria-label="Primary">${nav}</nav>
  </div>
</header>`;
  }

  async renderFooter() {
    const name = e(this.fm.name || "[Your Name]");
    const linkedin = e(this.fm.linkedin_url || "");
    const linkedinFavicon = this.fm.linkedin_favicon || "";
    const orcid = e(this.fm.orcid || "");
    const orcidFavicon = this.fm.orcid_favicon || "";
    const onairUrl = this.fm.onair_url || "";
    const onairFavicon = this.fm.onair_favicon || "";
    const linkedinLink = linkedin
      ? faviconLink(linkedin, "LinkedIn profile", linkedinFavicon, "LinkedIn")
      : "";
    const orcidLink = orcid
      ? faviconLink(`https://orcid.org/${orcid}`, "ORCID profile", orcidFavicon, "ORCID")
      : "";
    const onairLink = onairUrl
      ? faviconLink(e(onairUrl), "onAir Networks profile", onairFavicon, "onAir")
      : "";
    const contactHtml = await this.renderContact();
    return `<footer class="site-footer">
  <div class="footer-contact">${contactHtml}</div>
  <div class="footer-brand">© ${new Date().getFullYear()} ${name}</div>
  <p class="footer-note">Made with <a href="https://kilo.ai" target="_blank" rel="noopener noreferrer">Kilocode</a></p>
  <div class="footer-links">${linkedinLink}${orcidLink}${onairLink}</div>
</footer>`;
  }

  async renderPage({ title, description, activeId, mainHtml, canonical = null, bodyClass = "" }) {
    const sections = this.fm.sections.filter((section) => section.visible !== false);
    const css = fs.existsSync(CSS_FILE) ? `<style>\n${fs.readFileSync(CSS_FILE, "utf8")}\n</style>` : "";
    const endpoint = process.env.FORMSPREE_ENDPOINT || this.fm.form_endpoint || "";
    const js = JS_TEMPLATE.replace("__ENDPOINT__", JSON.stringify(endpoint));
    const canonicalTag = canonical ? `<link rel="canonical" href="${e(canonical)}">` : "";
    const footerHtml = await this.renderFooter();
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(description)}">
${canonicalTag}
${css}
</head>
<body class="${e(bodyClass)}">
${this.renderHeader(activeId, sections)}
<main>${mainHtml}</main>
${footerHtml}
<script>${js}</script>
</body>
</html>`;
  }

  async renderHome(contentHtml) {
    const hero = `<section class="home-hero">
  <div class="hero-copy">
    <h1>${e(this.fm.tagline || "Research, performance, and making.")}</h1>
    <p class="lede">${e(this.fm.intro || "")}</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="research-writing/">Explore my research <span>→</span></a>
      <a class="btn btn-ghost" href="#contact">Get in touch</a>
    </div>
    <dl class="meta">
      <div><dt>ORCID</dt><dd><a class="text-link" href="https://orcid.org/${e(this.fm.orcid || "")}" target="_blank" rel="noopener noreferrer">${e(this.fm.orcid || "")}</a></dd></div>
      <div><dt>Based in</dt><dd>${e(this.fm.location || "")}</dd></div>
      <div><dt>Currently</dt><dd>${e(this.fm.currently || "")}</dd></div>
    </dl>
  </div>
  <figure class="portrait">
    <img src="${e(assetUrl(this.fm.portrait || "assets/images/portrait.svg"))}" alt="Portrait" width="800" height="1000">
  </figure>
</section>`;
    const accomplishments = `<section class="section">
  <div class="section-heading">
    <div><h2>Recent professional accomplishments</h2></div>
    <p class="section-note">Selected roles, projects, and outcomes, newest first.</p>
  </div>
  ${contentHtml || '<p class="placeholder">No accomplishments yet.</p>'}
</section>`;
    const index = `<section class="section">
  <div class="section-heading">
    <div><h2>What I work on</h2></div>
    <p class="section-note">Six pages, one icon each. Icons reveal as you scroll.</p>
  </div>
  ${this.renderIndex()}
</section>`;
    return this.renderPage({
      title: this.fm.title || "[Your Name]",
      description: this.fm.description || "",
      activeId: "home",
      mainHtml: hero + accomplishments + index,
      canonical: this.baseUrl,
    });
  }

  async renderSectionPage(section, contentHtml) {
    const sectionId = section.id;
    const metadata = this.fm.sections.find((item) => item.id === sectionId) || {};
    const title = metadata.title || section.title || sectionId;
    const description = metadata.description || "";
    const icon = iconSvg(metadata.icon || "research");
    const iconHtml = `<div class="page-hero-icon-side" aria-hidden="true">${icon}</div>`;
    const hero = `<header class="page-hero">
  <div class="page-hero-bg" aria-hidden="true">${icon}</div>
  ${iconHtml}
  <div><h1>${e(title)}</h1><p>${e(description)}</p></div>
  ${iconHtml}
</header>`;
    const content = `<div class="page-content">${contentHtml || '<p class="placeholder">No content yet.</p>'}</div>`;
    return this.renderPage({
      title: `${title} — ${this.fm.name || "[Your Name]"}`,
      description: description || title,
      activeId: sectionId,
      mainHtml: hero + content,
      canonical: `${this.baseUrl}${sectionId}/`,
    });
  }

  async render404() {
    const main =
      '<div class="not-found"><h1>404</h1><p>That page could not be found.</p><p><a class="btn btn-primary" href="/">Back home</a></p></div>';
    return this.renderPage({
      title: "Page not found",
      description: "The page you requested could not be found.",
      activeId: "home",
      mainHtml: main,
      bodyClass: "error-page",
    });
  }
}

const JS_TEMPLATE = `
(function () {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (menuToggle && nav) {
    const setOpen = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    menuToggle.addEventListener('click', () => {
      setOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        menuToggle.focus();
      }
    });
  }

  const revealItems = document.querySelectorAll('[data-reveal]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-in'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35, rootMargin: '0px 0px -8% 0px' });
    revealItems.forEach((item) => observer.observe(item));
  }

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image">×</button><figure><img><figcaption></figcaption></figure>';
  document.body.appendChild(lightbox);
  const lightboxImage = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('figcaption');
  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
  };
  document.querySelectorAll('.gallery-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      lightboxImage.src = link.dataset.full;
      lightboxImage.alt = link.dataset.caption || '';
      lightboxCaption.textContent = link.dataset.caption || '';
      lightbox.classList.add('is-open');
      document.body.classList.add('lightbox-open');
      lightbox.querySelector('.lightbox-close').focus();
    });
  });
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target.classList.contains('lightbox-close')) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });

  const form = document.querySelector('.contact-form');
  const status = document.querySelector('.form-status');
  const endpoint = __ENDPOINT__;
  if (form && status && endpoint) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      status.textContent = 'Sending…';
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('Form submission failed');
        form.reset();
        status.textContent = 'Thank you — your message has been sent.';
      } catch (error) {
        status.textContent = 'Something went wrong. Please try again or email me directly.';
      }
    });
  }
})();
`;

function copyAssets() {
  if (!fs.existsSync(ASSETS_DIR)) return;
  fs.cpSync(ASSETS_DIR, path.join(OUT_DIR, "assets"), { recursive: true });
}

function ensurePlaceholderAudio() {
  const file = path.join(OUT_DIR, "assets", "audio", "placeholder.wav");
  if (fs.existsSync(file)) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const sampleRate = 44100;
  const channels = 1;
  const bits = 16;
  const seconds = 1;
  const dataSize = sampleRate * channels * (bits / 8) * seconds;
  const buffer = Buffer.alloc(44 + dataSize);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(channels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * channels * (bits / 8), 28);
  buffer.writeUInt16LE((channels * bits) / 8, 32);
  buffer.writeUInt16LE(bits, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);
  fs.writeFileSync(file, buffer);
}

async function main() {
  const { frontmatter, body } = readSite();
  const { body: bodyWithoutComponents, components } = extractComponents(body);
  const sections = parseSections(bodyWithoutComponents);
  const builder = new Builder(frontmatter, sections, components);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  copyAssets();
  ensurePlaceholderAudio();

  const homeContent = sections.home?.content || "";
  const homeHtml = await builder.renderContent(homeContent);
  fs.writeFileSync(path.join(OUT_DIR, "index.html"), await builder.renderHome(homeHtml), "utf8");

  let pageCount = 1;
  for (const section of frontmatter.sections) {
    if (section.visible === false || section.id === "home") continue;
    const sectionData = sections[section.id] || { title: section.title || section.id, content: "" };
    const contentHtml = await builder.renderContent(sectionData.content || "");
    const destination = path.join(OUT_DIR, section.id, "index.html");
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, await builder.renderSectionPage(section, contentHtml), "utf8");
    pageCount += 1;
  }

  fs.writeFileSync(path.join(OUT_DIR, "404.html"), await builder.render404(), "utf8");
  console.log(`Built ${pageCount} pages plus 404 into _site`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
