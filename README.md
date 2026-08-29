# Grip Theory by Jyo

A bilingual English/French rock-climbing journal built with React, Vite and TypeScript. Stories, field notes and practical guides from France.

## Tech stack

- **React 19** + **React Router v7** (clean language-prefixed paths: `/en`, `/fr`, `/en/post/<slug>`; GitHub Pages deep links handled via `404.html` redirect)
- **Vite 8** + TypeScript
- **react-markdown** for rendering posts
- **vite-plugin-pwa** for offline support (service worker)
- **Vitest** + Testing Library for unit and component tests

## Local development

```bash
npm install
npm run dev
```

Runs the dev server with hot reload at `http://localhost:5173`.

## Scripts

| Command            | Description                                  |
| ------------------ | -------------------------------------------- |
| `npm run dev`      | Start the Vite dev server                    |
| `npm run build`    | Type-check and build for production          |
| `npm run preview`  | Preview the production build                 |
| `npm run lint`     | Run ESLint                                   |
| `npm test`         | Run the test suite (Vitest)                  |

## Deployment

The site deploys automatically to GitHub Pages via `.github/workflows/deploy.yml` whenever the `main` branch is updated. A separate CI workflow (`.github/workflows/ci.yml`) runs lint, tests and the build on every push and pull request.

## Writing a new post

Posts are Markdown files with frontmatter, one per language:

- `src/content/posts/en/<slug>.md`
- `src/content/posts/fr/<slug>.md`

Frontmatter fields:

```markdown
---
slug: my-new-route          # URL slug, e.g. /#/post/my-new-route
category: places            # one of: places | practice | gear
tag: BOULDERING · FONTAINEBLEAU
title: My new route
time: 6                     # estimated read time in minutes (string)
date: 2026-05-01
image: https://.../photo.jpg
alt: Short description of the image
excerpt: One-sentence summary shown on the journal card.
---

## Section heading

Body text as normal Markdown...
```

The build auto-discovers posts via `import.meta.glob` (`src/content/loadPosts.ts`) and groups them by language from their file path. Keep the same slug in both languages so the bilingual switching stays in sync - the test suite enforces parity between `en/` and `fr/`.

## Structure

```
src/
  components/        Shared UI (header, footer, story card)
  content/           Site copy (en.ts, fr.ts) and Markdown posts
    posts/en/        English article Markdown files
    posts/fr/        French article Markdown files
  context/           Language provider + hook (localStorage persistence)
  hooks/             useDocumentTitle / SEO meta hook
  lib/               Pure logic (post filtering, language selection)
  pages/             Route components (Home, Article)
  test/              Test setup
  types.ts           Shared TypeScript types
```

## Language & URL filtering

- The EN/FR toggle is persisted in `localStorage` and auto-detects the browser locale on first visit.
- Journal theme filters are kept in the URL (`?category=gear`), so filtered views are shareable and bookmarkable.
