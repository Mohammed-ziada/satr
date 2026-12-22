# Satr open-source foundation implementation plan

> Inline execution under executing-plans and test-driven-development. The owner approved the scope and asked to proceed. Final independent review before release.

**Goal:** Ship a maintainable TypeScript project and a contributor-ready MIT open-source v0.1.0 release.
**Architecture:** Vite static build; typed native DOM modules, self-hosted fonts and dependencies, existing localStorage schema retained.
**Tech stack:** Node 24, TypeScript, Vite, Vitest/jsdom, ESLint, Prettier, Playwright CI, GitHub Pages Actions.
**Spec:** docs/superpowers/specs/2026-12-22-open-source-foundation.md

## Global constraints

- Use the isolated Mohammed-ziada account exclusively; preserve existing live URL and stored data.
- No new visitor accounts, server, analytics or cloud synchronization.
- MIT applies to project-authored code/assets; preserve third-party license notices.
- Run browser automation locally only through cua_repl; browser test suite runs on GitHub Actions.
- Backup imports append copies, are validated before writing, and preserve all existing documents on failure.

## Review focus

- Empty/legacy/corrupt/quota/stale-tab data and last-draft deletion behavior.
- HTML sanitization always runs, including export and imported Markdown.
- Production /satr/ asset paths and font availability without external CDN requests.
- Backup schema/size validation, duplicate IDs, partial writes, and history preservation.
- Contributor commands, required CI checks, deployment gating, and absence of credentials in artifacts.

### Task 1: Typed build and module migration

- [ ] Set up Node/package lock, strict tsconfig, Vite config and Vitest. Port existing twenty tests before changing storage behavior.
- [ ] Move storage to src/core/drafts.ts, with typed interfaces and validation. Split rendering, i18n, samples, styles, DOM helpers and UI coordinator.
- [ ] Bundle marked, DOMPurify and fonts locally. Add rendering tests that fail before mandatory sanitation is implemented.
- [ ] Verify unit tests, typecheck, production build, and unchanged local browser workflows at /satr/.

### Task 2: Local backup export/import

- [ ] Write failing tests for complete backup roundtrip, append-only imports, malformed schema, bounds, histories, quota and concurrent tabs.
- [ ] Add typed backup APIs to DraftStore and translated file-menu download/import controls with atomic validation and clear failure messages.
- [ ] Run all checks and inspect backup controls in local UI.

### Task 3: Community, security, CI and release

- [ ] Add MIT LICENSE, third-party notices/license files, bilingual READMEs, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, privacy/accessibility notes, changelog, roadmap and issue/PR templates.
- [ ] Add CI quality/browser jobs, production build artifacts, dependency update configuration and gated Pages deployment. Add browser tests for migration, drafts/history/delete/backup, RTL/LTR, mobile and dark/light.
- [ ] Push the feature branch, run CI, review and fix material issues, then merge and deploy. Preserve existing Pages output until the new build is ready.
- [ ] Enable free security/reporting settings and required status checks. Publish v0.1.0 with release notes and static build archive. Verify live files/UI and report any limits honestly.
