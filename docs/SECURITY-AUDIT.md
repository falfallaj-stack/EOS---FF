# Security audit and Phase 1 execution log

Date: 2026-09-20. Scope: every application and configuration file in the supplied workspace. The original application was one HTML file, a VS Code launch configuration, and a local skill document. No Git history, backend, database, accounts, API endpoints, deployment configuration, or dependency manifest was supplied.

## Findings recorded before remediation

| Severity | Finding | Resolution |
| --- | --- | --- |
| Critical | None identified | — |
| High | None confirmed | — |
| Medium | Remote PDF JavaScript executes with page privileges without integrity verification; supply-chain exposure, not a demonstrated compromised dependency | Vendor pinned pdf-lib 1.17.1 locally, retain its license, add SHA-384 SRI and a reproducible lockfile |
| Medium | No CSP or configured response security headers; defense-in-depth and framing gaps | Externalize application JS/CSS; enforce restrictive CSP, deny framing, add MIME, referrer, permissions and HSTS headers |
| Medium | Partial number parsing, missing finite/upper-bound checks, invalid date handling and unrestricted reason fallback can produce invalid financial output | Strict decimal, finite, range, real-calendar-date, and enum validation |
| Low | Third-party font requests expose visitor connection metadata | Use local system fonts; no external runtime requests |
| Low | Inputs can change while old results remain exportable; animated totals can be captured mid-animation | Invalidate results on edits; cancel obsolete rendering; export the stable final total |
| Low | Inline hover handlers hinder a restrictive CSP | Replace with stylesheet hover rules |

## Inspection coverage

- Injection: no SQL, NoSQL, shell execution, backend queries, URL-driven rendering, or server template interpolation exists. The added server maps exact public paths and rejects other paths and methods; it never interpolates input into filesystem paths.
- XSS: dynamic user-facing values use textContent. The existing SVG innerHTML assignment selects only two hardcoded icon strings; no untrusted value reaches it. Inline script injection is additionally blocked by CSP.
- Authentication/session management/access control: not applicable to this public, browser-only calculator. No JWTs, cookies, users, protected objects, or sessions exist.
- Secrets and sensitive data: no hardcoded credentials, keys, database connections, storage, analytics, or transmission of entered salary data found. There is no secret to move into .env. Added ignore rules prevent accidentally committing future .env files. Client-facing environment variables must never contain secrets.
- Inputs: salary 0.01–1 billion SAR; optional amounts 0–1 billion; vacation 0–36,500 days; GOSI 0–100%; all allow at most two decimal places. Dates must be real dates within 1900–2199 and the end must follow the start. Existing date-order behavior is retained. There is no server-side financial endpoint to validate; HTTP request method/path validation applies to the new static server.
- Dependencies: npm audit scanned the locked production and development tree: **0 critical, 0 high, 0 moderate, 0 low advisories**. The bundle is generated from the audited package. No claim is made that an empty advisory database proves absence of vulnerabilities.

## Execution log

1. Split the original inline stylesheet and script into assets/styles.css and assets/app.js; preserve the original HTML URL and element IDs.
2. Add package.json/package-lock.json, vendor script, local PDF bundle/license and SRI.
3. Remove externally hosted fonts and inline handlers; add strict CSP and referrer meta fallback.
4. Add server.cjs with a public-file allowlist and security headers; add _headers for compatible static hosts.
5. Replace permissive parsing, validate bounds/calendar dates/reasons, and translate validation errors.
6. Invalidate stale results, guard animation callbacks, export stable totals, handle PDF failures, and fix Arabic currency encoding and total positioning in the existing English PDF template.
7. Run security/browser regression suite before starting any design work.

## Phase 1 gate — passed

`node --test tests/security.test.cjs`: **5/5 passed** in isolated Chromium. Checks include original route and response headers; private-file/traversal/method rejection; all five separation reasons; English/Arabic switching; invalid inputs; blocked injected inline scripts; zero third-party requests; PDF library loading under CSP; stale-result hiding; and successful, parseable one-page PDF downloads with seven editable fields in both languages.

`npm audit --json`: **0 known vulnerabilities**, including development dependencies.

Phase 2 began only after both checks passed. The machine's installed Chrome crashed during startup, so tests use an isolated Playwright Chromium distribution.

## Deployment boundary

No production URL or hosting credentials were supplied. Response headers are verified on the included local server, not on an existing live deployment. HSTS only takes effect when received over HTTPS. Use a TLS reverse proxy for production, or copy the supplied header policy to the actual host. CSP frame-ancestors and X-Frame-Options cannot be enforced through HTML meta tags. Opening the HTML via file:// or an arbitrary static server is not equivalent to using the provided server/header configuration. Publish only the HTML, assets and hosting configuration, not the entire repository.

The original financial formulas and legal explanatory text are preserved; this audit is not legal certification of those formulas. In particular, existing month-end duration arithmetic and salary split assumptions remain business-rule limitations.

References: [pdf-lib upstream security advisories](https://github.com/Hopding/pdf-lib/security), [MDN frame-ancestors response-header requirements](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors).
