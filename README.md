# Service benefits calculator

Private, browser-only Saudi end-of-service calculator with English/Arabic, light/dark themes, responsive statements and fillable PDF exports. Entered financial data is neither stored nor uploaded.

## Run locally

Use Node.js 22 or later:

```sh
npm ci --ignore-scripts
npm run vendor
npm start
```

Open http://127.0.0.1:4173 or the original /eosb-calculator_0720.html route. Use the supplied server to receive the configured security headers. PORT may be set in the process environment; no secrets or .env file are required.

You may also open the source eosb-calculator_0720.html directly from VS Code or Finder; PDF export works offline. The source HTML omits browser SRI because file:// cannot enforce its CORS requirement. The server and dist build add SRI for HTTP hosting, and vendor/build/startup verify the pinned PDF bundle's SHA-384 digest. Keep the assets directory beside the source HTML. The dist directory is intended for HTTP hosting.

## Verify

```sh
npx playwright install chromium
npm test
npm audit
```

The tests run their own local server and headless Chromium. They cover input rejection, HTTP security headers, CSP enforcement, route preservation, calculation scenarios, English/Arabic PDF export, keyboard submission, stale state, responsive layout, and automated accessibility. Screenshots are saved under docs/screenshots.

## Publish

```sh
npm run build
```

Netlify is configured by `netlify.toml` to run the build and publish `dist`. For a manual Netlify deploy, upload the contents of `dist` or the ready-to-upload `output/eosb-calculator-netlify.zip`; uploading only `index.html` leaves every stylesheet, script, font and PDF asset unavailable. Deploy only `dist` to any other HTTPS static host that supports the supplied `_headers` file.

## Project map

- eosb-calculator_0720.html: semantic page structure and original route.
- assets/styles.css: shared design tokens, responsive layout and light/dark themes.
- assets/app.js: original financial formulas, strict validation, bilingual UI and PDF export.
- assets/gosi.js: shared GOSI calculation with the 45,000 SAR threshold, fixed 4,387.50 SAR monthly cap, payable-day proration and exact decimal ROUND_HALF_UP rounding.
- assets/pdf.js: HALA-styled three-page statement renderer with salary and settlement details, bilingual declarations, an employee signature area, seven editable employee/bank fields and a stable calculation snapshot.
- assets/legal: exact supplied bilingual declaration source, structured content and offline-rendered PDF page assets.
- assets/brand: official HALA logo assets, local Tajawal fonts, font license and source references.
- assets/vendor: pinned PDF library with integrity protection and license.
- server.cjs / _headers: public-file allowlist and header policy.
- docs/SECURITY-AUDIT.md: findings, remediation log, Phase 1 gate and deployment limits.
- docs/VALIDATION.md: design changes and final verification results.

The GOSI calculation follows the requested cap rule: basic salary plus housing at or above 45,000 SAR uses a fixed monthly contribution of 4,387.50 SAR regardless of the selected percentage. Below the threshold the selected percentage applies. Both paths prorate by payable days/calendar days, then round half-up to two decimals. The shared function accepts days worked directly (including zero and fractional days); the calculator derives payable days from employment dates. Other calculation formulas and legal notes are unchanged. Estimates are not legal certification.
