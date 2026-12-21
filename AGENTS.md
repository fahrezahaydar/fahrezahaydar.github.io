## Agent skills

### Issue tracker

Issues and specs live as local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default triage labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context. See `docs/agents/domain.md`.

## Component placement

- Page-specific / single-route components live next to that route in a private `_components/` folder (e.g. `src/app/[locale]/about/_components/`, `src/app/[locale]/_components/home/` for Home). `_`-prefixed folders are never routes.
- Components reused by two or more pages live in `src/components/` (`layout/`, `ui/`, `artwork/`, `sections/`, `projects/`).
- Components read copy from `src/content` and `src/messages`; no hardcoded copy, no raw hex colours.
- M4 is delivered per page: M4a Home → M4b About → M4c Projects → M4d Experience; each page replaces its own `PageStub` and adds its own e2e/axe coverage.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
