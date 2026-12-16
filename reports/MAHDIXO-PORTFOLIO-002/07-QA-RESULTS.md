# 07 · Browser QA

16 December 2026 · Playwright 1.66.0 · Chrome 159.0.8154.108 · axe-core 4.14.1

Tests used the local static preview at http://127.0.0.1:4873/ with a device pixel ratio of 1. Viewports below 1024 px used touch and mobile emulation. Paired cells show the homepage first and printable résumé second. Errors include browser console errors, uncaught exceptions and failed HTTP responses.

| Viewport | HTTP | Horizontal overflow (px) | Errors | Invalid fragments | axe violations | Header links | Menu |
| --- | --- | --- | ---: | ---: | --- | --- | --- |
| 320 × 640 | 200 / 200 | 0 / 0 | 0 | 0 | 0 / 0 | 6/6 | Pass |
| 360 × 800 | 200 / 200 | 0 / 0 | 0 | 0 | 0 / 0 | 6/6 | Pass |
| 390 × 844 | 200 / 200 | 0 / 0 | 0 | 0 | 0 / 0 | 6/6 | Pass |
| 412 × 915 | 200 / 200 | 0 / 0 | 0 | 0 | 0 / 0 | 6/6 | Pass |
| 768 × 1024 | 200 / 200 | 0 / 0 | 0 | 0 | 0 / 0 | 6/6 | Pass |
| 1024 × 768 | 200 / 200 | 0 / 0 | 0 | 0 | 0 / 0 | 6/6 | Inline |
| 1440 × 900 | 200 / 200 | 0 / 0 | 0 | 0 | 0 / 0 | 6/6 | Inline |
| 1920 × 1080 | 200 / 200 | 0 / 0 | 0 | 0 | 0 / 0 | 6/6 | Inline |

## Interaction and layout

- Each page has one H1. The checks found no broken images, offscreen text, text collisions across distinct content blocks or clipped headings. The layout shift observer recorded zero unexpected movement during load and the scroll sweep.
- Header links changed the fragment to the intended target. The skip link and View Projects CTA also navigated correctly. On compact screens, Enter opened five links, Escape closed the menu and returned focus, and selecting Projects closed the menu.
- Keyboard traversal at 390 and 1440 px checked the focus indicator and viewport position of each control with reduced motion enabled. JavaScript-disabled checks covered the visibility of navigation links.
- At 390 and 1440 px, the CV downloaded with the expected filename and matched the local PDF byte for byte. The résumé's print control invoked the browser print function, verified with a test stub. Print emulation hid the control. Chrome produced one A4 page.
- axe checked WCAG A and AA tags through 2.2 and best practices. The previous résumé triggered two landmark findings, both resolved. axe could not fully evaluate text over the hero background. A supplementary check compared computed foreground colors against sampled backgrounds with text temporarily transparent. All sampled hero text met 4.5:1 for normal text or 3:1 for large text at every tested width.
- This run used Chromium on Windows. Physical devices, other browser engines and screen-reader usability remain untested. Automated checks cannot certify full WCAG compliance.

## Evidence

| View | Previous | Preview | Full page | Résumé |
| --- | --- | --- | --- | --- |
| Desktop | [Before](screenshots/before-desktop.png) | [After](screenshots/after-desktop.png) | [Page](screenshots/desktop-full.png) | [View](screenshots/resume-desktop-full.png) |
| Mobile | [Before](screenshots/before-mobile.png) | [After](screenshots/after-mobile.png) | [Page](screenshots/mobile-full.png) | [View](screenshots/resume-mobile-full.png) |

[Browser checks](browser-summary.json) · [Focus and no-script checks](keyboard-summary.json) · [Hero contrast samples](contrast-summary.json) · [Lighthouse report](06-PERFORMANCE-REPORT.md)
