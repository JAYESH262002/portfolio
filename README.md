# Jayesh Singh — Portfolio

A minimal, interactive single-page portfolio built with vanilla HTML, CSS, and JavaScript.

## Local Preview

```bash
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Structure

- `index.html`: Semantic markup covering Overview, Experience & Ventures (CavinKare, Bloom under BrandSell, Only Solar), Skills, Education, Certifications, Interests, and Contact.
- `styles.css`: Warm linen light mode and charcoal dark mode with View Transitions, responsive layout, and print styles.
- `script.js`: Theme switching, scroll-spy navigation, interactive portrait color/tilt preview, experience filtering and collapsible details, skill context inspector, clipboard copy toast, mobile drawer, and contact modal.
- `test_portfolio.js`: Headless Chrome verification script.

## Verification

```bash
"/Users/rajput/Library/Application Support/com.raycast.macos/NodeJS/runtime/22.22.2/bin/node" test_portfolio.js
```
