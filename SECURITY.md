# Security policy

## Scope

This repository holds the static website of The GCG Company: page templates and copy (`src/`), build and validation scripts (`scripts/`) and the generated output (`dist/`, not tracked).

The site has no backend, database, login, contact form, cookies or analytics. It collects and stores no visitor data.

Out of scope:

- RedAI-Web and other external sites that the pages link to.
- Vulnerabilities in third-party developer packages. Report those upstream. The published site ships no runtime dependencies.

## Reporting a vulnerability

Use GitHub's private vulnerability reporting: on the repository page, open **Security → Advisories → Report a vulnerability**. Do not open a public issue for a security problem.

Include the affected file or URL, the steps to reproduce it and the possible impact. Do not put real credentials, personal data or other secrets in the report.

The repository is maintained on a best-effort basis. No response time is guaranteed.

## Secrets and private material

- Never commit API keys, tokens, passwords, `.env` files, private URLs, personal data or internal documents.
- If a secret is committed by mistake, remove it from the code, rotate it at the source and clean the Git history before the repository is shared.
- `.freebuff/` is local state for a desktop tool. It is listed in `.gitignore` and must stay out of Git.

## Supported versions

Only the latest commit on the `main` branch is supported.
