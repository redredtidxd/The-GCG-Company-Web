# The GCG Company — Corporate website

Bilingual (English / Spanish) static corporate site for The GCG Company, built around the GCG Monogram identity.

**Copyright © 2026 The GCG Company. All rights reserved.** This repository is publicly viewable and is not open source. No license is granted to reuse the code, copy, design or brand assets. See [RIGHTS.md](RIGHTS.md).

## Quick start

```bash
npm install
npm run build      # generates dist/
npm run preview    # serves dist/ at http://127.0.0.1:4173/
npm run check      # validates the generated pages
```

`npm start` runs the build and then the preview server. The preview uses port `4173`; set `PREVIEW_PORT` to change it.

The generated `dist/` folder is the complete static site. It can be served by any static file host; no hosting configuration is included in this repository yet. `scripts/serve.mjs` is only a local preview server.

## Architecture

- `src/config.mjs` — routes, language mapping, navigation ids, the RedAI-Web URL and the site origin (`SITE_URL`).
- `src/content/en.mjs`, `src/content/es.mjs` — all copy and metadata per language. Both files follow the same shape.
- `src/templates/layout.mjs` — HTML shell, metadata, hreflang, Open Graph, JSON-LD and the pre-paint theme script.
- `src/templates/components.mjs` — shared header, footer, brand lockups, theme toggle, language switch, status tags, page heads and hero artwork.
- `src/templates/marks.mjs` — the GCG Monogram (symbol and compact/full lockups), entity marks and the standalone icon.
- `src/templates/pages/*.mjs` — one template per page type.
- `src/assets/css/*.css` — design system source files, concatenated in filename order into `dist/assets/styles.css`. Includes light and dark theme tokens.
- `src/assets/main.js` — color theme toggle and persistence, mobile navigation, focus handling, restrained reveals and the project-status filter.
- `scripts/build.mjs` — static page generator, robots file, manifest and sitemap.
- `scripts/images.mjs` — favicons, install icons and Open Graph cards generated from the GCG Monogram.
- `scripts/check.mjs` — output validator (metadata, navigation, links, placeholders, forbidden terms).
- `scripts/serve.mjs` — local preview server with clean URLs.

## Design system

- **GCG Monogram.** Three geometric letters: the first G is the group, the C is the connection between divisions, and the last G is growth. The outer letters use the foreground colour; the central C uses the bronze accent.
- **Formats.** Symbol (icon, favicon, profiles), compact lockup (`GCG / THE COMPANY`) and full lockup (`THE GCG COMPANY / INDEPENDENT TECHNOLOGY & CREATIVE GROUP`).
- **Colour.** Charcoal and warm white are the main colours, bronze is the accent and grey is secondary.
- **Themes.** Light and dark modes are driven by tokens in `01-base.css`. The theme follows the system by default; the header toggle stores the choice in `localStorage` (`gcg-theme`). The head script sets the theme before first paint.

## Pages and URLs

| Page | English | Español |
| --- | --- | --- |
| Home | `/` | `/es/` |
| About | `/about/` | `/es/sobre-nosotros/` |
| Studios | `/studios/` | `/es/estudios/` |
| Outnode AI | `/outnode-ai/` | `/es/outnode-ai/` |
| Projects | `/projects/` | `/es/proyectos/` |
| Contact | `/contact/` | `/es/contacto/` |

Each language has its own HTML page, `<html lang>`, title, description and Open Graph tags. The EN / ES selector links to the translated equivalent page. When a public `SITE_URL` is set, the build also emits canonical URLs, hreflang alternates, absolute Open Graph image URLs, JSON-LD and `sitemap.xml`.

Outnode Chat is not a separate page: it is presented as the website of the Outnode AI substudio inside `/outnode-ai/`. GCG Studios is not part of the site.

## Domain and site origin

No production domain is configured yet.

- `SITE_URL` is read from the environment at build time: `SITE_URL=https://your-domain.example npm run build`.
- While `SITE_URL` is not set, or uses a reserved host (`.example`, `.test`, `.invalid`, `localhost`, loopback, `example.com`, `example.net`, `example.org`), the build treats it as not configured. It omits `<link rel="canonical">`, hreflang link tags, `og:url`, `og:image`, `twitter:image`, JSON-LD, `sitemap.xml` and the sitemap line in `robots.txt`. No placeholder domain appears in the generated files.
- The default internal placeholder is `https://thegcgcompany.example`. It is only a fallback value in `src/config.mjs` and is not published.
- To enable the full metadata, set `SITE_URL` to the real HTTPS origin. No other file needs to change.
- The build prints whether the site origin is configured.

## Before publishing

1. **Set the real origin.** When the domain is chosen, build with `SITE_URL=https://your-domain.example npm run build` (replace with the real domain; the `.example` value here is only a syntax example). This turns on canonical URLs, hreflang alternates, Open Graph URL and image, JSON-LD and `sitemap.xml`.
2. **Contact.** Official contact channels are not announced. The contact page states this and shows no email address, phone number, office address, social account, form or placeholder value. When official channels exist, edit `contact` in `src/content/en.mjs` and `src/content/es.mjs`.
3. **Update the mark only if it changes.** The GCG Monogram lives in `src/templates/marks.mjs`; icons and Open Graph cards are generated from it.
4. **Update project stages only when confirmed.** Stage labels are plain content in both language files (`status` values: `active`, `alpha`, `development`, `planned`, `archived`).
5. **Confirm the copyright holder name.** The repository uses the name "The GCG Company" in the copyright notice. If a different legal entity or person must hold the copyright, confirm the exact legal name and update `RIGHTS.md`, `README.md` and the footer copyright text in both content files.

## Content rules kept by this build

- The GCG Monogram is the current identity. No provisional, interim or concept wording is shown.
- RedAI-HQ is the only studio marked active. RedAI-Web is the studio's public alpha website: roleplay, chatbots and conversation with AI, with more in the future. It has the `Alpha` status, an entry in the project directory and a row in the RedAI-HQ ecosystem list. Outnode AI is a substudio within RedAI-HQ, marked in development, with ownership stated as 50% RedAI-HQ and 50% CEO of Outnode AI.
- Nexus is described as the model structure of Outnode AI: N-Series (supermodels assembled from five or more models from other companies), U-Series (created from scratch at Outnode AI) and D-Series (derived from heavily modified external models). Work on Nexus v0.1 of the U-Series is stated as underway.
- The N-Series list contains 14 models with the stages given in the brief: Existing, In creation or Listed. No capabilities, performance, benchmarks or release dates are claimed.
- The group's focus is described as gradual across artificial intelligence, chatbots, games, series, films and books. No future division is announced as operating.
- Gims.ai, GCG Studios and Provisional / Interim wording are removed and checked against the output.
- No founding date, employee count, headquarters, testimonial, customer metric or company statistic is used.
- The contact page states that official channels have not been announced. It shows no placeholder values, email address, phone number, social account or form.
- RedAI-Web (`https://redaiweb.duckdns.org/`) is linked from the header, the footer, the RedAI-HQ ecosystem list and the project directory. External links open in a new tab.
- The projects filter is real client-side filtering; it is hidden until JavaScript enables it.
- All internal links point to generated pages.

## Repository files

- `README.md` — overview, commands, domain notes and content rules.
- `RIGHTS.md` — proprietary rights notice: all rights reserved, no open-source license.
- `CONTRIBUTING.md` — content, translation and code rules for changes.
- `SECURITY.md` — private vulnerability reporting and secret handling.
- `.github/workflows/verify.yml` — CI: installs from the lockfile, builds `dist/` and runs the validator on every push to `main` and on pull requests.
- `.gitignore` — keeps `node_modules/`, `dist/`, logs, local environment files and `.freebuff/` out of Git.

## Security

- The site has no backend, database, form, analytics, cookies or API keys.
- The source tree holds no credentials or personal data.
- External links use `rel="noopener noreferrer"`. The preview server serves only files inside `dist/`.
- See `SECURITY.md` for the reporting process.

## Contributing

Read `CONTRIBUTING.md`. Run `npm run build` and `npm run check` before proposing a change.

## Copyright and rights

Copyright © 2026 The GCG Company. All rights reserved.

This repository is publicly viewable but is not open source. No license is granted to copy, modify, distribute or reuse the code, copy, design or brand assets. See `RIGHTS.md` for the full notice. `package.json` keeps `"license": "UNLICENSED"` and `"private": true`, so the package cannot be published to npm by accident.

Third-party build components keep their own licenses: the Archivo, Source Serif 4 and IBM Plex Mono fonts are under the SIL Open Font License 1.1, and `sharp` is under the Apache License 2.0.

## Dependencies

- Runtime: none (static HTML, CSS, JS, self-hosted fonts).
- Build only: `sharp` for PNG icons and Open Graph cards; Fontsource packages supply the WOFF2 font files copied into `src/assets/fonts/`.
