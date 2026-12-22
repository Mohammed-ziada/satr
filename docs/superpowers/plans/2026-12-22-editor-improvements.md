# Satr editor improvements implementation plan

> Execute inline using executing-plans and test-driven-development. The user authorized all four improvements and continuing deployment to the personal account.

**Goal:** Correct sample formatting, use crisp vector branding, simplify mobile tools, and support named local drafts with recovery history.
**Architecture:** Preserve the static frontend and existing storage preferences. Extract the existing embedded application into assets/editor.js for maintenance; introduce a separately testable dependency-free drafts store. No server or account is required by website visitors.
**Tech stack:** Native HTML/CSS/JavaScript, localStorage, Node test runner.
**Spec:** The four improvements accepted in the conversation; this document records their implementation choices.

## Global constraints
- Deploy only to Mohammed-ziada/satr after verification.
- Preserve custom arMd.text exactly when migrating; normalize only known unchanged legacy samples.
- Keep Arabic/English, dark/light, export, copy, keyboard shortcuts, and sanitized rendering working.
- Save snapshots at most once per minute during typing, retain 20, and always checkpoint before restore, clear, reset, and import.
- Report storage failures; never show a false saved status. Preserve malformed storage instead of overwriting it.

## Review focus
- Empty and custom legacy text, malformed JSON, full/unavailable storage.
- Draft switches during debounce and page close; concurrent updates from two tabs.
- Repeated restores and history limits; titles containing HTML.
- RTL/LTR mobile layouts with no page overflow, keyboard-accessible extra tools/dialogs.
- Arabic/English code blocks and tables preserve intended indentation.

### Task 1: Local drafts and recovery
- [ ] Write and run failing Node tests for migration, isolated documents, persisted selection, rename, snapshots, restore, bounds, corruption, quota failure, and concurrent changes.
- [ ] Implement assets/drafts.js exposing DraftStore, normalizeSample, StorageError, and a storage key.
- [ ] Extract editor.js; integrate draft picker/new/rename/history dialogs, flush pending saves before switches and pagehide, migrate legacy data safely, and report storage errors.
- [ ] Run node --test and browser scenarios for create/edit/switch/reload/rename/restore.

### Task 2: Samples, SVG, and mobile tools
- [ ] Verify the legacy sample bug with a normalization regression test, then normalize template indentation while preserving fenced code indentation.
- [ ] Trace the approved transparent logo into vector paths; use native inline themed SVG and a small SVG favicon. Keep original assets available.
- [ ] Keep bold/italic/heading/list/link visible on mobile; move secondary tools into an accessible toggle, 44px touch targets, and preserve selection on formatting.
- [ ] Run node --test, syntax/diff checks, inspect desktop and 390px Arabic/English layouts in dark/light.

## Final verification and release
- [ ] Review diff for data loss and stale save paths; fix material issues and rerun checks.
- [ ] Merge the verified feature branch locally into main, push using the isolated personal credentials, and verify Pages serves the new files and behavior.
