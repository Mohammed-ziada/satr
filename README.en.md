<p align="center">
  <img src="public/brand/satr-logo.svg" alt="Satr" width="210" />
</p>

<h1 align="center">Satr — an Arabic-first writing space</h1>

<p align="center">
  Markdown editing, live preview, local drafts and recovery history.
  <br />
  <a href="https://mohammed-ziada.github.io/satr/">Open Satr</a> · <a href="README.md">العربية</a> · <a href="CONTRIBUTING.md">Contribute</a>
</p>

![Satr desktop interface](docs/images/satr-desktop.png)

Write in Arabic or English, review formatting as you type, and export your document. Satr runs in your browser without accounts or a server for storing your text.

## Features

- Markdown editing with a live HTML preview sanitized by DOMPurify.
- RTL/LTR writing, Arabic/English interface, and light/dark themes.
- Five locally bundled Arabic fonts: Cairo, Tajawal, Amiri, Noto Naskh Arabic and IBM Plex Sans Arabic.
- Named local drafts with create, rename, switch and delete actions, plus the latest 20 history snapshots per draft.
- Open Markdown files; export Markdown or HTML; print to paper or PDF through your browser.
- Export a JSON backup including drafts and history; import copies without replacing existing drafts.

## Keeping your work safe

Drafts live in `localStorage` for the current browser and site origin only. There is no cross-device or cross-browser sync. Clearing site data or using private browsing can remove your writing. Data is **not encrypted**. Keep backups outside your browser for important work.

Use the file menu to export a JSON backup and keep it somewhere safe. Import accepts valid Satr backups up to 10 MiB and appends copies with their history. Permanent deletion requires confirmation and removes history too; deleting the final draft opens a new blank document. Storage failures show a warning.

Libraries and fonts are bundled in the build. There is no analytics, backend or cloud sync. Image URLs you insert may contact third parties, and opening links navigates to their destinations. Read the [privacy notes](docs/PRIVACY.md).

## Run locally

Install **Node.js 24** and npm, then:

```bash
git clone https://github.com/Mohammed-ziada/satr.git
cd satr
npm ci
npm run dev
```

Open the Vite address printed in your terminal. The application's base path is `/satr/`.

```bash
npm run check       # Types, lint, formatting, unit tests and production build
npm test            # Vitest tests
npm run test:e2e    # Playwright tests; requires Playwright browsers
npm run build       # Generate dist/
npm run preview     # Preview the production build locally
```

Install Chromium for browser tests with `npx playwright install chromium`; Linux may require `npx playwright install --with-deps chromium`. CI installs browsers and runs the browser suite automatically.

## Project layout

| Path                             | Contents                                                     |
| -------------------------------- | ------------------------------------------------------------ |
| `src/core/`                      | Drafts, storage, backups, Markdown rendering and preferences |
| `src/ui/` and `src/main.ts`      | Native DOM interface and application coordination            |
| `src/i18n.ts` and `src/content/` | Interface translations and sample documents                  |
| `src/styles/`                    | Styles and local fonts                                       |
| `public/`                        | Static assets, including branding                            |
| `tests/`                         | Unit and browser tests                                       |
| `.github/workflows/`             | Validation, build and deployment                             |

Satr uses Vite, strict TypeScript and native DOM APIs. GitHub Pages publishes the `dist/` output at the [public site](https://mohammed-ziada.github.io/satr/).

## Contributing and support

Read the [contribution guide](CONTRIBUTING.md), then [report a bug or suggest a feature](https://github.com/Mohammed-ziada/satr/issues/new/choose). Report vulnerabilities through the [security policy](SECURITY.md), rather than a public issue. See the [accessibility notes](docs/ACCESSIBILITY.md), [roadmap](ROADMAP.md) and [changelog](CHANGELOG.md).

## License

Original project code and assets are [MIT licensed](LICENSE), © 2026 Mohamed Ziada. Third-party libraries and fonts retain their own licenses; see [third-party notices](THIRD_PARTY_NOTICES.md).
