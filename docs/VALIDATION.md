# Phase 2 execution and validation

Phase 2 started only after the Phase 1 security suite passed (5/5) and npm audit returned zero known vulnerabilities. Final expanded suite: **8/8 test groups passed**.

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

No original routes or API endpoints were removed. The original project had no API endpoints. Calculation, editing, language switching, and PDF workflows pass after redesign. Original legal text and calculation formulas remain business assumptions rather than newly verified legal advice.
