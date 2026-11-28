# AGENTS.md

Personal portfolio site. Plain HTML + CSS + TypeScript, no framework, no bundler.

## Layout

- `main.html` — markup. Loading overlay (`#loader`) + a centered `.board` card holding the section cards (About, Projects, Contact).
- `style.css` — all design. Crumpled-paper background is pure CSS gradients + an inline SVG grain data-URI; no image assets.
- `main.ts` — behavior source. `main.js` is generated — edit the `.ts`, never the `.js`.
- `PLAN.md` — design direction. Read it before changing the look.
- `tsconfig.json` / `package.json` — build config.

## Workflow

1. Edit `main.ts` for behavior, `style.css` for design, `main.html` for content.
2. Run `npm run build` after any `main.ts` change (`npm run watch` while iterating).
3. Verify by opening `main.html` directly in a browser — no server needed.

## Conventions

- Colors and shared values live as CSS variables in `:root`. Extend that set rather than hardcoding new values.
- Every animation gets a `prefers-reduced-motion` fallback, and anything JS-driven gets a `<noscript>` fallback.
- The page is compiled as a plain script (no ES modules) so `file://` keeps working. Keep it that way unless a bundler is added.
- Loading flow: `main.ts` adds `body.is-ready` after `load` (min 900 ms), CSS fades the loader out and the page in. Reuse that class instead of adding new state flags.
- Theme: `data-theme` on `<html>` (`light` / `dark`), set by `main.ts` from `localStorage`, falling back to the OS preference. Dark palette is the `[data-theme="dark"]` variable block; add new theme-dependent values there rather than in a separate rule.
- Responsive: sizes use `clamp()` / `min()` / `max()` and the `minmax(min(200px, 100%), 1fr)` grid idiom so nothing overflows down to 320px. Hover effects sit behind `@media (hover: hover)`. Test at 320, 768, 1440 widths and in phone landscape.

## Gotchas

- `main.js` must exist in the repo or the page breaks. Rebuild before committing TS changes.
- Rename `main.html` to `index.html` before deploying to static hosting; the current name is local-only.
- The paper texture is decorative layers in `style.css` — tune crease density there if it looks busy on large screens.
