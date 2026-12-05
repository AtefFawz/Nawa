# Changelog

All notable changes to Nawa are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [6.1.0]

### Fixed

- **Mixed Arabic/English text.** Phone numbers and other digit runs inside Arabic task titles no longer read backwards, and `#tags` keep the hash on the correct side in both UI languages (`UserText` / `TagText` in `src/components/bidi.tsx`).
- Text inputs (title, notes, quick add, tags, subtasks) pick their direction from what the user types (`dir="auto"`) without changing the empty-field alignment.
- Undo/redo glyphs mirror under RTL.
- Mobile header: the search box takes a full row, so the sort and action buttons no longer squeeze it.
- Splash screen showed a leftover name from another project.

### Removed

- Unused dev dependencies (`@testing-library/*`, `jsdom`) and the empty test setup file.
- Duplicate npm scripts (`start`, `test:ci`), duplicate `addDays` re-exports and a stale coverage path.
- `docs/REVIEW.md`, folded into this changelog.

### Added

- GitHub Actions workflow (lint, types, format, unit tests, native config check, web and native builds, Playwright).
- End-to-end test for mixed-direction text.

## [6.0.0]

A rewrite of 5.1 that kept its identity, the Capacitor/Tauri shells and OS-scheduled reminders.

### Fixed from 5.1

- Backups exported tasks only and import overwrote the user's theme; now a full-document export and an import that keeps the current language and theme.
- Import accepted any array element; now Zod validation with per-field defaults and duplicate-id repair.
- PWA icons declared `any maskable` with one image; now separate `any` and `maskable` icons.
- A service worker with a `push` handler and no subscription implied a feature that did not exist; now Workbox through `vite-plugin-pwa` with prompt-style updates and no fake push.
- No update flow; now a "New version – Reload" banner.
- A 1,200-line component and a 2,800-line stylesheet; now feature folders, split styles and a pure core.
- Plain JavaScript; now strict TypeScript (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`).
- "Today" was captured once and went stale after midnight; now day keys and one injectable clock that rolls over.
- Completed tasks could still notify; completing now clears the reminder.
- Other tabs' storage events were ignored; now validated cross-tab sync.

### Added

- Natural-language quick add (Arabic and English), subtasks with progress, repeating tasks, lists and tags, pinned tasks, drag and drop with keyboard reordering, search, sorting, Upcoming view, undo/redo, command palette, insights, per-task focus time, snooze, CSV export, English UI, skip link and full keyboard use.

### Upgrading from 5.x

First launch reads the 5.x keys (`nawa.tasks.v2`, `nawa.theme`, `nawa.notifications.settings.v1`) and folds them into `nawa:v3`: categories become lists, `high|medium|low` become priority 3/2/1, reminders are kept and completion history is rebuilt so streaks start from the real past. 5.x backups can still be imported.
