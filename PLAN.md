# Portfolio Plan

Personal portfolio. Plain HTML + CSS + TypeScript, no framework. Design direction lives here; build steps live in `AGENTS.md`.

## Feel

Quiet, editorial, physical. The page should look like a sheet of paper on a desk — warm off-white in light mode, charcoal paper at night. Type is serif, spacing is generous, nothing moves unless it earns it.

## Structure

1. **Loading page** — crumpled paper background, small `ADITYA` wordmark, thin sweeping progress bar. Holds for a 900 ms minimum, then fades out.
2. **Landing board** — one large paper card, centered, holding the section cards.
3. **Section cards** — About, Projects, Contact, Social, as nested cards inside the board. One column on phones, growing to a row of up to four on wider screens. Clicking a card opens its details in a square floating window; several can stay open, and windows drag by their title bar.
4. **Theme toggle** — fixed top-left, animated sun/moon, light and dark, remembered per visitor.

## Visual language

- **Paper:** layered CSS gradients form the creases; an inline SVG turbulence layer adds grain. No image assets.
- **Light palette:** paper `#f2eee4`, ink `#2b2a27`.
- **Dark palette:** paper `#171614`, ink `#e9e4d9`.
- **Surfaces:** the board is translucent over the paper; cards are one step lighter, with hairline borders and a soft shadow.
- **Motion:** short, eased transitions only — loader fade, card lift on hover, icon morph. All of it disabled under `prefers-reduced-motion`.

## Responsive rules

- Fluid spacing with `clamp()` and safe-area insets.
- Grid collapses cleanly down to 320 px wide.
- Touch devices get no hover state.

## Next

- Replace placeholder card copy with real About / Projects / Contact content.
- Give cards real destinations once there are pages to link to.
- Rename `main.html` to `index.html` and deploy when ready.
