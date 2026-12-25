# Content checklist

Replace every bracketed placeholder in `site.md`, then run `npm ci && npm run build`.

## Global

- [ ] `name` — display name in the header, footer, and page titles.
- [ ] `title` and `description` — site metadata.
- [ ] `tagline` and `intro` — hero copy.
- [ ] `location` and `currently` — hero metadata.
- [ ] `portrait` — replace `assets/images/portrait.svg` with a photograph when available.
- [ ] `form_endpoint` or the `FORMSPREE_ENDPOINT` variable — Formspree endpoint.
- [ ] `linkedin_url` and `orcid` — verify links.

## Sections

- [ ] Home: replace the timeline entries in the Home component.
- [ ] Research & Writing: replace the non-academic writing entries. ORCID content comes from the public ORCID API (or `data/orcid.json` as a fallback).
- [ ] Public Speaking: replace the featured talk and timeline entries.
- [ ] Voice Acting: replace the demo title, credits, and transcript. Replace `assets/audio/placeholder.wav` with real audio.
- [ ] Spirituality: replace technique names, descriptions, and tags.
- [ ] Art & Music: replace gallery images/captions and the track entry.
- [ ] Modeling: replace gallery images/captions.

## Components

- `timeline` — list of entries with `year`, `role`/`title`, `org`/`event`, optional `location`, `description`, and optional `url`.
- `featured` — object with `title`, `event`, `date`, `url`, and `description`.
- `orcid` — object with `id` and optional `max`; content comes from the ORCID cache/API.
- `writing` — list of entries with `title`, `url`, `year`, and `description`; sorted newest first.
- `audio` — list of entries with `title`, `src`, optional `duration`, `credits`, and optional `transcript`.
- `gallery` — list of entries with `src`, `alt`, optional `caption`, and optional `full`.
- `techniques` — list of entries with `name`, `description`, and optional `tags`.

## Assets

- Images: `assets/images/`.
- Audio: `assets/audio/`; the build creates a silent placeholder if none is supplied.
- Use alt text, sensible dimensions, and compressed formats.
