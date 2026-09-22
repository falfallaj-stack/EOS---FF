# Phase 2 execution and validation

## Published-site repair and settlement PDF expansion — 2026-09-22

The supplied Netlify URL was reproduced as an unstyled, nonfunctional page: the HTML returned 200 while its CSS, JavaScript, font, logo and PDF dependencies returned 404. `netlify.toml` now runs the static build and publishes `dist`; a complete manual-deploy archive is available at `output/eosb-calculator-netlify.zip`.

The exported statement now contains seven pages: employee/bank information; total salary and settlement breakdowns; four exact bilingual declaration sections; and a bilingual employee signature page. The settlement page includes vacation days and amount, the final net transfer, and Basic salary, Housing allowance and Transportation allowance. All seven rendered pages were visually inspected. The unit, hosted-browser and offline-browser suites pass, including PDF downloads in both interface languages, CSP enforcement, responsive behavior, GOSI scenarios and fractional vacation days.

## Direct-file PDF export fix — verified

The reported remaining failure was reproduced in offline Chromium using `file://`: the PDF library was undefined because the browser blocked its Subresource Integrity attribute when a CORS-enabled request was unavailable. The authored HTML now loads the pinned local bundle without an SRI attribute. The HTTP server and published build add SRI, preserving browser integrity enforcement for hosted pages. Vendoring, server startup and build also verify the bundle against its pinned SHA-384 digest. Running the vendor script no longer breaks direct-file loading.

The earlier browser-test approval problem did not recur on this verification attempt. **All 23 test groups pass**, including actual offline local-file PDF downloads in English and Arabic; the hosted PDF workflow; GOSI, fractional vacation balances and security checks; HALA logos and permanently visible sections; and the 16-combination responsive/accessibility matrix. The local HTML download was parsed successfully as a one-page PDF with seven editable fields, with no browser errors. Publishing remains separate and has not been performed.

## HALA design and PDF export update — 2026-09-21

The calculator now uses HALA's official green/white vector logos, reference greens/mint surfaces, rounded controls and a local Tajawal Arabic font. Asset sources and the font license are in assets/brand. Salary breakdown and additional pay/deductions are permanent sections; English labels are Basic salary, Housing allowance and Transportation allowance, with corresponding Arabic translations.

The PDF renderer is isolated in assets/pdf.js and uses the official vector logo, green header, prominent net amount, aligned settlement rows, and seven editable fields. The export failure was reproduced as `No /DA (default appearance) entry found for field: name`: setting a field's font size before addToPage failed. Font size is now set after its appearance is initialized. The download link is attached before clicking, removed afterward, and its blob URL is retained for 60 seconds. Export uses one calculation snapshot.

Current verification: **10/10 local PDF/GOSI tests pass**. Checks include branded one-page PDF generation, valid editable fields/appearance streams, persistence after filling, zero/negative/large settlements, and the download-handler lifecycle with a simulated document. The actual vendored browser PDF library is used in the PDF tests. PyMuPDF rendered the sample and its layout was visually inspected; pypdf independently verified all seven canonical fields and widgets. Static source/build asset references and permanently visible section markup pass checks.

The updated browser suite could not run: automatic approval review rejected its local-server/browser launch because workspace credits were exhausted. Previous browser/accessibility results below describe earlier versions, not a fresh verification of this HALA redesign. Publishing remains pending the earlier authorization request. The current sample is output/pdf/hala-benefit-statement.pdf and contains synthetic calculation data, with personal fields blank.

Phase 2 started only after the Phase 1 security suite passed (5/5) and npm audit returned zero known vulnerabilities. Initial redesign suite: **8/8 test groups passed**. The GOSI cap update passed **16/16 test groups**. After the decimal vacation-day validation fix, the combined suite passes **18/18 test groups**.

## Decimal vacation-day validation fix

The generic two-decimal validator rejected the reported value `22.36164`. Vacation balances now retain fractional-day precision within the existing 0–36,500 day range, with `step="any"` in the form. At an 8,000 SAR monthly wage, the regression test confirms 22.36164 days produces a displayed vacation entitlement of SAR 5,963.10 without changing the entered days. Monetary inputs and the GOSI percentage retain their two-decimal precision checks; leading decimals (`.5`) and insignificant trailing zeros (`9.750`) are accepted. Malformed, negative, infinite and over-limit inputs remain rejected.

Validation errors now name the affected field in English or Arabic, open its disclosure, move focus to it, and associate the error with the input for assistive technology. Editing that field clears the error without removing its original hint association. Source and static output were updated locally; publication remains pending the previously requested authorization.

## GOSI cap update

The shared `assets/gosi.js` function accepts basic salary, housing allowance, calendar days in the month, payable days and the existing GOSI percentage. At a base of 45,000 SAR or more it uses a fixed monthly deduction of 4,387.50 SAR, regardless of the percentage. Below that threshold, the selected percentage applies to the actual base. Both branches prorate before rounding. Decimal ratios and BigInt arithmetic implement ROUND_HALF_UP at the final cent without prematurely rounding the daily rate.

Seven unit-test groups cover the exact threshold, above-threshold full/partial months, below-threshold full/partial months, all calendar month lengths including leap February, half-cent rounding, zero/fractional payable days, and invalid inputs. A browser integration group verifies six fixtures against displayed GOSI and net pay, including mid-month hiring and termination. PDF export checks now exercise the cap in both interface languages. English and Arabic explanatory text, the server allowlist and static build include the new module. No dependencies were added.

## Design changes by file

- **eosb-calculator_0720.html:** semantic navigation, main/form/aside/footer structure; skip link; date and employment fields moved ahead of pay adjustments; salary details and legal notes use native disclosures; dedicated empty state; statement total moved above itemized results; input hints linked with aria-describedby; decorative icons hidden from assistive technology.
- **assets/styles.css:** consistent cool neutral/emerald palette, 4/8px spacing rhythm, system font hierarchy, two-column desktop and stacked mobile layouts, high-contrast light/dark tokens, minimum 44px controls, visible keyboard focus, subtle hover/result transitions, and reduced-motion support. Browser font scaling remains usable.
- **assets/app.js:** native form submission supports Enter, result receives focus after successful submission, mobile results scroll into view, dark mode follows system preference until overridden, and added interface text is translated into Arabic with RTL layout. No additional persistence or remote calls introduced.

## Coverage

| Check | Result |
| --- | --- |
| Original HTML URL and new root alias | HTTP 200 |
| Private files, traversal attempts, non-GET/HEAD methods | Rejected |
| CSP, HSTS, frame denial, MIME sniffing prevention | Response headers verified locally |
| Injected inline JavaScript | Blocked by CSP |
| Runtime third-party requests | None |
| All five employment reasons | Expected five-year reward values |
| Resignation thresholds | 1, 2, 4, 5, 9, 10 and 12-year cases |
| Salary, vacation, income, deductions and GOSI | Expected net value SAR 31,833.33 for the fixture |
| Malformed/negative/infinite/over-limit inputs | Rejected; statement hidden |
| Calendar validation | Invalid leap date rejected |
| Stale results on edit | Hidden; export unavailable |
| PDF export in English and Arabic UI | Parseable one-page PDF, seven editable fields |
| Keyboard submit | Enter calculates successfully |
| Responsive layout | No horizontal overflow at 320, 390, 768 and 1440px |
| Accessibility | Zero axe WCAG 2 A/AA and WCAG 2.1 AA violations across 16 language/theme/width combinations |
| 200% text size | No horizontal overflow at 390px |
| System theme and manual override | Verified |
| Reduced motion, empty and error states | Verified |
| Page errors during responsive matrix | None |
| Dependency audit | Zero known vulnerabilities |

Desktop light and Arabic mobile dark screenshots were visually inspected. Additional captured combinations are in docs/screenshots. Automated accessibility checks do not substitute for a complete assistive-technology audit. Tested browser: isolated Playwright Chromium; Safari/Firefox were not tested.

No original routes or API endpoints were removed. The original project had no API endpoints. Calculation, editing, language switching, and PDF workflows pass after redesign and the GOSI update. Other calculation formulas and legal notes remain unchanged business assumptions rather than newly verified legal advice.
