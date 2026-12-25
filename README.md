# Personal site

Static, accessible site built from one `site.md` and deployed with GitHub Pages.

## Local build

```bash
npm ci
npm run build
python3 -m http.server 8000 --directory _site
```

Open <http://localhost:8000>.

The build writes generated files to `_site`. Edit `site.md` and rebuild. CSS lives in the `css` field of `site.md`; the build inlines it into every page. `build.js` uses Node and the `marked` / `js-yaml` packages declared in `package.json`.

## Content

- `site.md` holds the frontmatter, CSS, and all page content.
- Components use fenced blocks (`::: timeline`, `::: orcid`, etc.).
- `CONTENT.md` is the replacement checklist.
- Assets live in `assets/images/` and `assets/audio/`; the build copies them to `_site/assets/`.

## Deployment

The repository must be named `the-pezman.github.io` for the root URL `https://the-pezman.github.io/`. In GitHub repo settings:

1. Set Pages source to **GitHub Actions**.
2. Add repository variable `FORMSPREE_ENDPOINT` with your Formspree form endpoint.
3. Add secrets `ORCID_CLIENT_ID` and `ORCID_CLIENT_SECRET` for live ORCID data.
4. Push to `main` or run the workflow manually.

If ORCID credentials are absent, the build reads the public ORCID API and refreshes `data/orcid.json`; if that fails, it falls back to the cached data. Add credentials for higher-rate access.

## Form

The contact form uses Formspree and posts to the configured endpoint. Without an endpoint, it renders a notice and a `mailto:` fallback. The destination is `jp659@georgetown.edu`.

## Notes

This local copy was built without committing or pushing. The GitHub repository and Formspree/ORCID accounts are external dependencies.
