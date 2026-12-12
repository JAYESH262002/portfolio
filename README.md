# Jayesh Singh — Product & Operations Portfolio

A visual-first, fast-loading portfolio designed for immediate comprehension across Product Management and Supply Chain / Operations roles.

## Structure

1. **Header & Navigation (`index.html`)** — Single-line navigation (`Overview`, `Work`, `Route & Terms`, `Capabilities`, `Contact`), full name wordmark (`Jayesh Singh.`), Light/Obsidian Dark theme toggle, and resume download/view actions.
2. **01 · At-a-Glance Hero (`#overview`)** — Clear `BTech CSE ('24) → MBA Operations ('28)` positioning, one-click email copy pill, headline proof metrics (`~300` outlets, `~₹60,000` fulfilled value, `SAP · SQL · Python`), and a 3-step Career Arc card.
3. **Signature Cutout Band (`.reel-band`)** — High-contrast obsidian marquee mask (`OPS.`, `PM.`, `DATA.`, `LPU.`) switching at `1.1s` intervals with pause controls and reduced-motion support.
4. **02 · What I Delivered (`#work`)** — 2×2 visual case study cards (`CavinKare Mumbai 6-Beat Territory`, `Bloom BrandSell Fulfillment`, `Product & Ops Analytics Stack`, `BTech CSE → MBA Operations`) with interactive domain filtering and a split deep-dive modal (`#caseModal`).
5. **03 · Route & Terms (`#lab`)** — Two focused interactive modules: a clickable 6-Beat Mumbai Corridor canvas (`#opsLabCanvas`) and a 3-tier Bloom Institutional Pricing Terms slider.
6. **04 · Open Capabilities & Credentials (`#skills`)** — Three scannable capability pillars paired with seven verifiable certificate shields and one-click credential ID copy buttons.
7. **05 · Contact & Quick Facts (`#contact`)** — Structured contact modal generating ready-to-send Gmail web, mailto, or clipboard inquiry drafts, plus resume delivery via `api/resume.js` (`?inline=1` preview and attachment download).

## Files

- `index.html` — Semantic HTML5 markup and structured JSON-LD metadata
- `styles.css` — Light & Dark design tokens, visual diagrams, responsive breakpoints down to `320px`, reduced-motion, and print styles
- `script.js` — Interactive canvas renderers, accessible WAI-ARIA tablists, modals, resume resolution, and scroll progress
- `api/resume.js` — Serverless endpoint serving `resume/Jayesh_Singh_Resume.pdf` as download or `?inline=1` preview
- `test_portfolio.js` — Automated static hygiene, WCAG AA contrast, interactive DOM/keyboard, and responsive viewport test suite
