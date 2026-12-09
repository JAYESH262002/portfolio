# Jayesh Singh — Portfolio

A refined single-page portfolio built with vanilla HTML, CSS, and JavaScript.

## Local Preview

```bash
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Structure

- `index.html`: Editorial hero with serene fiber-backdrop atmosphere, borderless studio portrait integrated into the hero background, and key metrics strip (`Bloom` under BrandSell, `CavinKare`, `LPU` BTech + MBA), Three-Lens Operating Blueprint & Approach, interactive Experience Chronology, Skills (including Python & Pandas), Education timeline, Certifications, Interests, Contact (with dynamic `resume/` folder download), mobile drawer, and email draft modal.
- `api/resume.js` & `vercel.json`: Serverless handler that reads whatever resume file is placed inside the `resume/` directory and serves it as a download.
- `styles.css`: Soothing cool-mist porcelain default light mode (`#F4F7FC`) with energetic electric-cobalt (`#2563EB`) and vibrant coral (`#EA580C`) highlights, `Instrument Serif`, `Onest`, and `DM Mono` typography, session-scoped dark mode (`#0B101B`), responsive layout, and clean print stylesheet.
- `script.js`: Viewport-culled serene hero spline backdrop, 3-lens operational switcher, role focus ticker, live IST clock, sliding pill navigation, 3-milestone rotating chronometer dial & year odometer, FLIP skill filters, accordion, and clipboard copy controls.
- `test_portfolio.js`: Headless Chrome CDP verification suite across desktop, tablet, and mobile viewports.

## Verification

```bash
"/Users/rajput/Library/Application Support/com.raycast.macos/NodeJS/runtime/22.22.2/bin/node" test_portfolio.js
```
