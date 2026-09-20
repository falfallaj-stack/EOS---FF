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

Deploy only dist to an HTTPS static host that supports the supplied _headers file; otherwise configure those headers using the host's equivalent controls. The included Node server is a localhost preview server, not a TLS terminator. HSTS requires HTTPS, and frame protection requires response headers. Keep package files, tests and source-only configuration outside the public document root.

## Project map

- eosb-calculator_0720.html: semantic page structure and original route.
- assets/styles.css: shared design tokens, responsive layout and light/dark themes.
- assets/app.js: original financial formulas, strict validation, bilingual UI and PDF export.
- assets/gosi.js: shared GOSI calculation with the 45,000 SAR threshold, fixed 4,387.50 SAR monthly cap, payable-day proration and exact decimal ROUND_HALF_UP rounding.
- assets/vendor: pinned PDF library with integrity protection and license.
- server.cjs / _headers: public-file allowlist and header policy.
- docs/SECURITY-AUDIT.md: findings, remediation log, Phase 1 gate and deployment limits.
- docs/VALIDATION.md: design changes and final verification results.

The GOSI calculation follows the requested cap rule: basic salary plus housing at or above 45,000 SAR uses a fixed monthly contribution of 4,387.50 SAR regardless of the selected percentage. Below the threshold the selected percentage applies. Both paths prorate by payable days/calendar days, then round half-up to two decimals. The shared function accepts days worked directly (including zero and fractional days); the calculator derives payable days from employment dates. Other calculation formulas and legal notes are unchanged. Estimates are not legal certification. The PDF template remains English in both interface languages, with SAR amounts and seven editable employee/bank fields.
