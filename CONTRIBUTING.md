# Contributing

This repository holds the source of The GCG Company website. It is publicly viewable and proprietary: all rights are reserved (see `RIGHTS.md`). Changes are accepted at the maintainer's discretion.

## Ground rules

- Do not invent company facts: no founding dates, staff, offices, clients, partnerships, emails, phone numbers, metrics, benchmarks, release dates or testimonials.
- Keep the difference between active, public alpha, in-development, planned and archived work. Status labels come from `statusLabels` in both content files.
- Do not add a claim that the company has not confirmed.
- Keep English and Spanish in sync. `src/content/en.mjs` and `src/content/es.mjs` have the same shape and the same facts.
- Preserve the GCG Monogram and the light/dark palette unless the owner approves a brand change.
- Do not add frameworks, services, trackers, forms or API integrations unless the site genuinely needs them.
- Do not add placeholder contact details, email addresses, phone numbers, social accounts or forms. The contact page states that official channels have not been announced.

## Making a change

1. Edit sources under `src/`. Never edit `dist/` directly; the build generates it.
2. Copy lives in `src/content/en.mjs` and `src/content/es.mjs`.
3. Templates live in `src/templates/`.
4. Styles live in `src/assets/css/` and are joined in filename order.
5. Build and validate:

```bash
npm ci
npm run build
npm run check
```

A change is ready when `npm run check` prints `Result: PASS`. When `SITE_URL` is not set, canonical links, social image URLs, JSON-LD and `sitemap.xml` are omitted by design. Set `SITE_URL=https://your-domain.example` to check the full metadata output.

Open the changed pages in both themes and at a mobile width, not only in the desktop light view.

## Content and translation style

- Short sentences. Concrete nouns. No slogans, no promises, no filler.
- Spanish should read naturally. Avoid literal translations of English idioms.
- Brand names (The GCG Company, RedAI-HQ, Outnode AI, Outnode Chat, Nexus, N-Series, U-Series, D-Series, RedAI-Web) are not translated.

## Commits and pull requests

- One change per commit. Say why in the message.
- Do not commit secrets, `.env` files, `node_modules/`, `dist/` or local tooling folders.
- All contributions become part of a proprietary, all-rights-reserved repository. Submitting a change does not grant a license to anyone else.
- In a pull request, state what changed and what was checked.

## Reporting a security problem

Do not open a public issue. Follow `SECURITY.md`.
