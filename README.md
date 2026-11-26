# Knowledge Base — Help Desk content editor

A web editor for the internal knowledge base that powers the Helpy employee portal and an AI support agent. Editors and support engineers maintain a tree of folders, questions and answers, and control who sees which answer. The same application shows the base "through the eyes" of a specific employee, so support can verify targeting and wording before publishing.

## Stack

| Area | Tech |
| --- | --- |
| UI | React 19, TypeScript 5, Gravity UI (`@gravity-ui/uikit`, `components`, `navigation`), SCSS modules |
| Build | Vite 8 (Rolldown / Oxc), `vite-plugin-svgr`, CSP generation via `@yandex-infradev/vite-plugin-csp` |
| Routing | React Router 7 (`createBrowserRouter`) |
| State | Zustand 5 + Immer (`shared/lib/zustand`), no React Query |
| Data | Axios + `axios-retry`, Zod schemas for form validation, `react-hook-form` |
| Content | `@gravity-ui/markdown-editor`, `@diplodoc/transform` (YFM), `markdown-it` plugins |
| Misc | i18next / react-i18next (ru + en), `date-fns`, `react-virtuoso`, `allotment`, `framer-motion` |
| Tests | Playwright (e2e + HAR mocks + screenshot diffs), Vitest + jsdom (unit) |
| Quality | ESLint 9 (flat config, `@yandex-infradev/linter`), Stylelint, `tsc --noEmit` |
| Delivery | Docker (multi-stage) + nginx, Yandex Deploy unit (`a.yaml`) |

## Architecture

The project follows Feature-Sliced Design ("pages first"): features used by a single page live inside that page, `src/features` only holds flows reused across pages.

```
src/
├── app/        # shell: router, theme, initialization, maintenance screen, toasts
├── pages/      # HomePage, FolderPage, QuestionPage, NotFoundPage
├── widgets/    # Tree, PathBreadcrumbs, ReviewStatusPicker
├── features/   # Answer, CreateFolder, CreateQuestion, DeleteFolder/Question,
│               # ContentFilter, Search, CreateIssue, ParentFolderShortDescription
├── entities/   # folder, question, tree, user, contentFilter, searchHistory
├── shared/     # api client, UI kit, hooks, icons, constants, i18n, types
└── static/     # static assets
tests/          # Playwright: page objects, HAR mocks, reference screenshots
```

Cross-entity imports go through `@x/` re-export files (`src/entities/folder/@x/question.ts`) to avoid circular dependencies.

## Key features

- **Content tree** — virtualized folder tree (`react-virtuoso`) with search, used as the main navigation.
- **Folder and question pages** — split-view editing (`allotment`), breadcrumbs, drag-free inline navigation, 404 handling.
- **Folder/question relations** — a question can be attached to several folders and is edited once for all of them.
- **Audience-targeted answers** — an answer is shown to a country, legal entity, subdivision or everyone; when several match, the narrowest audience wins (conflict detection is unit-tested).
- **Two layers of text** — public "for the user" content and internal notes, rendered as YFM Markdown with a live preview.
- **Review workflow** — answers carry macros, editors, experts, a review period and one of four statuses (`DRAFT`, `ACTUAL`, `IN_REVIEW`, `OBSOLETE`), all editable from a status picker.
- **Search** — keyword search with query history and an optional AI (semantic) mode, both in a command-palette style modal.
- **Content filter** — pick an employee and see the base exactly as they would, including which answer wins.
- **Report a mistake** — an inline banner opens a prefilled ticket to support.
- **Bilingual UI** — Russian and English dictionaries with automatic language detection.

## Getting started

Requirements: Node.js >= 24.15.0, npm >= 11.12.1.

```bash
npm ci
cp .env.example .env      # fill in the values, see the table below
npm run start             # dev server on http://localhost:3000
```

Other scripts:

```bash
npm run build             # production build to build/
npm run type-check        # tsc --noEmit
npm run eslint            # lint src
npm run stylelint         # lint styles
```

The dev server proxies `/back` and `/s3-bz` to `CONFIG_API_PROXY_URL`, so a backend (or a stub) must be reachable for the app to render data.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `REACT_APP_NAME` | Application name, used for RUM/error-counter projects and the static-assets path |
| `REACT_APP_VERSION` | Version shown in the UI footer and used in the assets path |
| `REACT_APP_DEPLOY_FROM_BRANCH` | Set on branch builds; switches the base path to a preview CDN folder |
| `REACT_Y_METRIKA_ID` | Yandex Metrika counter id |
| `REACT_CSP_NONCE` | Placeholder replaced with a response nonce at deploy time |
| `CONFIG_HOST` | Host the Vite dev server binds to |
| `CONFIG_API_PROXY_URL` | Backend base URL for the `/back` and `/s3-bz` dev proxies |
| `CONFIG_SSL_CRT_FILE` / `CONFIG_SSL_KEY_FILE` | Optional local HTTPS certificate paths |
| `PLAYWRIGHT_OAUTH_TOKEN` / `CONFIG_OAUTH_TOKEN` | OAuth token used by the Playwright suite |

## Tests and linting

```bash
npm run test-unit         # Vitest (src/**/*.test.ts)
npm run test              # Playwright, Desktop FHD + Desktop HD projects
npm run test:playwright-ui
npm run test-update-screenshots   # regenerate reference screenshots in Docker (Linux)
```

Playwright replays recorded API traffic from `tests/__har__`, so the suite runs without a backend; network entries are recorded with `npm run test-har`. Reference screenshots live in `tests/__screenshots__/linux` and are compared per project/viewport. Docker-based runs (`npm run test-docker`) reproduce the CI environment.

## Notes

Extracted from the internal monorepo for portfolio purposes; some internal integrations are stubbed. Deploy descriptors were sanitized: registry hosts, vault secret handles, OAuth client ids and internal hostnames were replaced with placeholders, and `.env` files are not published — use `.env.example` as a starting point.
