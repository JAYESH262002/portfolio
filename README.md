# Jayesh Singh — Product & Operations Portfolio

A visual-first, fast-loading portfolio designed for immediate comprehension across Product Management and Supply Chain / Operations roles.

## Structure

1. **Header & Navigation (`index.html`)** — Single-line navigation (`Overview`, `Work`, `Route & Terms`, `Capabilities`, `Contact`), sliding indicator (`#navSlider`), `Jayesh Singh.` wordmark with 60fps parabolic ball-hop animation, Light/Obsidian Dark theme toggle, and resume download/view actions.
2. **01 · At-a-Glance Hero (`#overview`)** — `BTech CSE ('24) → MBA Operations ('28)` positioning paired with Instrument Serif italics, clickable copy-email badge, 3 headline metrics (`~300` outlets, `~₹60,000`, `SAP · SQL · Python`), and an interactive 3-stage Live Execution Radar canvas (`#heroStageCanvas`).
3. **Signature Cutout Band (`.reel-band`)** — High-contrast obsidian marquee mask (`OPS.`, `PM.`, `DATA.`, `LPU.`) switching at `1.1s` intervals with pause controls and reduced-motion support.
4. **02 · What I Delivered (`#work`)** — Alternating Split App Mockup Showcase cards (`CavinKare Territory Scale`, `Bloom BrandSell Launch`, `ERP & Decision Stack`, `Techno-Commercial Operator`) featuring 3-column outcome strips, domain filter tabs, and a split deep-dive modal (`#caseModal`).
5. **03 · Route & Terms (`#lab`)** — Two focused interactive modules: a clickable 6-Beat Mumbai Corridor canvas (`#opsLabCanvas`) and a 3-tier Bloom Institutional Pricing Terms slider.
6. **04 · Core Skills & Verified Badges (`#skills`)** — Seven double-framed beveled octagonal skill seals (`.oct-badge`) paired with four numbered hairline rows with hover sweeps (`.sweep-list`) and one-click certificate ID copy buttons (`LE5RK2AIQXFP6`, `YKV48CR8ISLV3`).
7. **05 · Contact CTA, Ticker & Kinetic Footer (`#contact`)** — Obsidian gallery CTA card, live `Asia/Kolkata` IST clock (`#liveIstClock`), 4-tile quick summary, Gmail/Mailto/Copy delivery modal (`#contactModal`), continuous capabilities marquee ticker, parabolic bouncing `P R O D U C T · O P S .` wordmark, and `api/resume.js` PDF delivery.

## Files

- `index.html` — Semantic HTML5 markup, synchronous reload scroll-to-top guard, and structured JSON-LD metadata
- `styles.css` — Light & Obsidian Dark tokens, chamfered octagon badges, mockup showcase windows, responsive breakpoints down to `320px`, reduced-motion, and print styles
- `script.js` — 60fps parabolic hop physics, live canvas renderers, WAI-ARIA tablists, `<dialog>` modals, clean anchor scrolling, and dynamic resume resolution
- `api/resume.js` — Serverless endpoint serving `resume/Jayesh_Singh_Resume.pdf` as attachment download or `?inline=1` preview
- `assets/photos/` — Curated `2560px`-wide non-AI real-world photographs (`cavinkare.jpg`, `bloom.jpg`, `analytics.jpg`, `lpu.jpg`; CC0 / CC BY-SA licensed via Openverse & Wikimedia Commons)
- `test_portfolio.js` — Automated static CSS/HTML hygiene, WCAG AA contrast, interactive DOM/keyboard, reload-to-top, and `320px–1440px` responsive verification suite
