# Jayesh Singh — Portfolio

A minimal, animated single-page portfolio built with vanilla HTML, CSS, and JavaScript.

## Local Preview

```bash
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Structure

- `index.html`: Overview, Experience & Chronology (Bloom under BrandSell, CavinKare, Only Solar, LPU Education), interactive Skills, Education timeline, Certifications, Interests, Contact, mobile navigation drawer, and email draft modal.
- `styles.css`: Warm sunlit ivory default light mode with coral, mint, amber, and indigo accents, manual session dark mode (persisting on page reload after manual toggle, resetting to light mode on fresh link/URL visits), responsive grid, and print styles.
- `script.js`: Interactive dot-field backdrop, role ticker, 3D parallax portrait stage, live IST clock, sliding pill navigation, original scroll-linked chronometer canvas & rolling year odometer, FLIP skill filters, and clipboard copy controls.
- `test_portfolio.js`: Headless Chrome verification suite.

## Verification

```bash
"/Users/rajput/Library/Application Support/com.raycast.macos/NodeJS/runtime/22.22.2/bin/node" test_portfolio.js
```
