# Satr open-source foundation

The owner approved the open-source recommendations: MIT licensing, Arabic/English documentation, contribution and issue/PR guidance, automated quality and browser checks, security/dependency hygiene, local backup export/import, and a documented v0.1.0 release. They also asked for a professional codebase rather than a standalone HTML project.

Implementation choice: Vite + strict TypeScript native DOM modules, Vitest for core/rendering tests, Playwright browser tests on GitHub Actions. Preserve the lightweight frontend, the approved logo and UI, and every existing feature. HTML remains the semantic entry point; styles, translations, samples, rendering, persistence, DOM helpers and application coordination become separate modules. Runtime packages and fonts are bundled locally. No backend, accounts, analytics or cloud sync are introduced.

Data compatibility: retain arMd.drafts.v1 and existing preference keys, exactly preserve custom/empty legacy text, history, selection and stale-tab safeguards. Backup imports append new-ID copies and never replace existing drafts. Invalid or oversized files and storage failures leave original data untouched. Existing sites remain at https://mohammed-ziada.github.io/satr/.

Release: use only Mohammed-ziada credentials. CI validates strict types, lint/format, unit/security tests, production build and browser scenarios. Pages deploys the dist artifact only after those checks. Add free repository security settings and required CI checks after the migration is verified. Publish a v0.1.0 release and downloadable production build, with honest storage/privacy limits and third-party notices.
