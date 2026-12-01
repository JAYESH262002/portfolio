# Jayesh Singh — Portfolio

A minimal, animated single-page portfolio built with vanilla HTML, CSS, and JavaScript.

## Local Preview

```bash
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Structure

- `index.html`: Editorial hero with kinetic portrait + proof strip (`Bloom` under BrandSell, `CavinKare`, `Only Solar`), Three-Lens Perspective & Approach section, interactive Experience Chronology, Skills, Education timeline, Certifications, Interests, Contact, mobile drawer, and email draft modal.
- `styles.css`: Warm sunlit ivory default light mode (`#FFFBF5`) with editorial `Instrument Serif` + `Onest` + `DM Mono` pairing, high-contrast sunset coral/mint/amber/indigo accents, manual session dark mode (persisting on page reload after manual toggle, resetting to light mode on fresh link/URL visits), responsive grid, and print styles.
- `script.js`: Viewport-culled 2D kinetic portrait matrix (hover magnetic swirl, click sonar wave, and scroll dispersion), 3-mode morphing particle showcase (`Route Wave`, `Outreach Ripples`, `Connected Systems`), interactive dot-field backdrop, role ticker, live IST clock, sliding pill navigation, rotating chronometer canvas & year odometer, FLIP skill filters, accordion, and clipboard copy controls.
- `test_portfolio.js`: Headless Chrome verification suite.

## Verification

```bash
"/Users/rajput/Library/Application Support/com.raycast.macos/NodeJS/runtime/22.22.2/bin/node" test_portfolio.js
```
