# Echelon — Next-Gen AI Platform Speed Run (Phase 1)

A premium, responsive landing page for an AI automation platform, built with **zero
external UI/animation libraries** — vanilla HTML, CSS and JavaScript only.

## Brand
**Echelon** — "Automation that earns its rank, not its hype." The name plays on the
brief's own "tier matrix" requirement: pricing tiers, feature primitives, and
proof points are all framed as *ranks* in an execution hierarchy.

## Files
- `index.html` — semantic markup, full SEO/OG/Twitter metadata, JSON-LD schema
- `styles.css` — design tokens from `colorPallet.pdf`, layout, all motion/easing
- `app.js` — Feature 1 (pricing matrix engine) + Feature 2 (bento/accordion + context lock)
- `assets/` — the provided SVG icon pack, used throughout (cog, chart-pie,
  arrow-trending-up, link, cube, arrow-path, chevrons, search)

## How the two core features work

**Feature 1 — Matrix-driven pricing, isolated currency engine**
`pricingMatrix` in `app.js` is a 3×3 object (tier × currency) holding only base
monthly rates. Every visible price — monthly or annual, in INR/USD/EUR — is
*computed* by `computePrice()` at runtime; nothing is hardcoded. Switching the
billing toggle or currency dropdown calls `updatePricesInPlace()`, which walks
the existing `.price-card` DOM nodes and mutates only their text content. The
pricing grid itself is never re-rendered, so no parent or sibling layout
reflows — verify in DevTools' Performance/Rendering tab.

**Feature 2 — Bento ⇄ Accordion with Context Lock**
Desktop renders a bento grid (`#bentoGrid`); below the 980px breakpoint the
same `featureContent` array renders as an accordion (`#accordionList`). Both
read/write a single shared `activeIndex`. A `matchMedia` listener detects the
breakpoint crossing and calls `setActive(activeIndex)` again, so if a bento
node was hovered/focused right as the window is resized into mobile, the
matching accordion panel opens automatically — no context is lost.

## Running locally
No build step needed.
```bash
cd out
python3 -m http.server 8080
# visit http://localhost:8080
```

## Deploying (for submission)
1. Push this folder to a new public GitHub repo.
2. Deploy with Vercel/Netlify "Import project" (no build command needed —
   it's static), or drag-and-drop the `out/` folder onto Netlify Drop.
3. Paste the resulting live URL + repo URL into your submission form.

## Notes for evaluators
- No Tailwind/Bootstrap/Framer Motion/Radix/Shadcn — all CSS is custom,
  all motion is native CSS transitions + the Web Animations API.
- Entry animation orchestration (`[data-reveal]`) completes within ~280ms.
- Reduced-motion is respected (`prefers-reduced-motion`).
