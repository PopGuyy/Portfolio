# AGENTS.md

Personal portfolio site. Plain HTML + CSS + TypeScript, no framework, no bundler. One page — no routing.

## Layout

- `index.html` — markup. Loading overlay (`#loader`) + a centered `.board` card holding the section cards (About, Projects, Contact, Social). Each card opens an in-page window (`#window-layer`); detail copy lives in `<template id="detail-*">`.
- `style.css` — all design. Crumpled-paper background is pure CSS gradients + an inline SVG grain data-URI; no image assets. Includes the window chrome and its minimize dock.
- `main.ts` — behavior source. `main.js` is generated — edit the `.ts`, never the `.js`.
- `tests/smoke.mjs` — jsdom smoke test for the window behavior (`npm test`).
- `PLAN.md` — design direction. Read it before changing the look.
- `tsconfig.json` / `package.json` — build config.
- `.github/workflows/pages.yml` — deploys the static files to GitHub Pages on push to `main`.
- `robots.txt` / `sitemap.xml` — SEO, point at `https://popguyy.github.io/Portfolio/`.

## Workflow

1. `npm install` once after cloning.
2. Edit `main.ts` for behavior, `style.css` for design, `index.html` for content.
3. Run `npm run build` after any `main.ts` change (`npm run watch` while iterating).
4. Run `npm test` after touching window or hash logic.
5. Verify by opening `index.html` directly in a browser — no server needed.

## Git

One branch: `main`. Commit and push to `origin/main` after each change. Commit messages use a prefix: `feat:`, `style:`, `docs:`, `fix:`.

## Deploy

GitHub Pages serves the repo through `.github/workflows/pages.yml`. Pages must be enabled once: repo Settings → Pages → Source: **GitHub Actions**. URL: `https://popguyy.github.io/Portfolio/`.

## Conventions

- Colors and shared values live as CSS variables in `:root`. Extend that set rather than hardcoding new values.
- Every animation gets a `prefers-reduced-motion` fallback, and anything JS-driven gets a `<noscript>` fallback.
- The page is compiled as a plain script (no ES modules) so `file://` keeps working. Keep it that way unless a bundler is added.
- Loading flow: `main.ts` adds `body.is-ready` after `load` (min 900 ms), CSS fades the loader out and the page in. Reuse that class instead of adding new state flags.
- Theme: `data-theme` on `<html>` (`light` / `dark`), set by `main.ts` from `localStorage`, falling back to the OS preference. Dark palette is the `[data-theme="dark"]` variable block; add new theme-dependent values there rather than in a separate rule.
- Responsive: sizes use `clamp()` / `min()` / `max()` and the `minmax(min(200px, 100%), 1fr)` grid idiom so nothing overflows down to 320px. Hover effects sit behind `@media (hover: hover)`. Test at 320, 768, 1440 widths and in phone landscape.
- Detail windows: one window per section, cloned from `#window-template` into `#window-layer`, content from `<template id="detail-{key}">` by the card's `data-detail`. To add a section, add a card with a `data-detail` button and a matching template — no JS change. Windows float above the page (no backdrop, page stays usable), can be dragged by the title bar, and several can be open at once. State lives as `is-open` / `is-min` / `is-max` classes on each `.window`; minimized windows appear as pills in `#window-dock`. Positions are inline `left`/`top` px, clamped to the viewport and remembered per section in `localStorage`.
- URLs: opening a window writes `#<key>` via `pushState`; closing pops it, so Back closes windows. `popstate` is the source of truth. Under 600px windows go full-screen and dragging is disabled in `main.ts`.

## Gotchas

- `main.js` must exist in the repo or the page breaks. Rebuild before committing TS changes.
- The paper texture is decorative layers in `style.css` — tune crease density there if it looks busy on large screens.
- Detail windows are square (`aspect-ratio: 1`). If you change the width, keep the `min(…, 100vw - 2rem, 100vh - 2rem)` cap so they still fit short screens.
