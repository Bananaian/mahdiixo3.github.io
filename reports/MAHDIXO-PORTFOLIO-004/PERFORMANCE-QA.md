# Local regression checks

Chrome 159.0.8154.108, Playwright 1.66.0 and axe-core 4.14.1 ran against the local static server. Lighthouse used the prior mobile and desktop presets. Each median is taken independently across three fresh navigations.

| Device | Run | Performance | Accessibility | Best practices | SEO | LCP ms | CLS | TBT ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| mobile | [002 median](../MAHDIXO-PORTFOLIO-002/06-PERFORMANCE-REPORT.md) | 98 | 100 | 100 | 100 | 1518 | 0 | 176 |
| desktop | 002 median | 100 | 100 | 100 | 100 | 411 | 0 | 0 |
| mobile | 1 | 93 | 100 | 100 | 100 | 1693 | 0.0000 | 321 |
| mobile | 2 | 97 | 100 | 100 | 100 | 1657 | 0.0000 | 185 |
| mobile | 3 | 100 | 100 | 100 | 100 | 1660 | 0.0000 | 28 |
| mobile | Median | 97 | 100 | 100 | 100 | 1660 | 0.0000 | 185 |
| desktop | 1 | 100 | 100 | 100 | 100 | 409 | 0.0000 | 0 |
| desktop | 2 | 100 | 100 | 100 | 100 | 407 | 0.0000 | 0 |
| desktop | 3 | 100 | 100 | 100 | 100 | 407 | 0.0000 | 0 |
| desktop | Median | 100 | 100 | 100 | 100 | 407 | 0.0000 | 0 |

Performance varied by run. The initial mobile run missed 95. Inspect blocking time alongside paint timing. These are local navigation results. Field INP and production CDN behavior are unknown.

## Playwright

| Viewport | Navigation | Axe violations | Layout shift | Console or request errors |
| --- | --- | ---: | ---: | ---: |
| 320 × 640 | 6/6 | 0 | 0 | 0 |
| 360 × 800 | 6/6 | 0 | 0 | 0 |
| 390 × 844 | 6/6 | 0 | 0 | 0 |
| 412 × 915 | 6/6 | 0 | 0 | 0 |
| 768 × 1024 | 6/6 | 0 | 0 | 0 |
| 1024 × 768 | 6/6 | 0 | 0 | 0 |
| 1366 × 768 | 6/6 | 0 | 0 | 0 |
| 1440 × 900 | 6/6 | 0 | 0 | 0 |
| 1920 × 1080 | 6/6 | 0 | 0 | 0 |

There was no detected horizontal overflow, clipped text, collision of visible text blocks, missing image, invalid internal fragment or uncaught exception. Hidden labels were excluded from text geometry checks. Keyboard focus, compact navigation, touch fallback, preference switching, links, cursor accuracy, selection, tilt, lazy SVG decoding and image dimensions were exercised. Human review covered laptop, tablet and mobile previews. Other engines, physical devices and screen readers remain untested. Automated accessibility checks have limits, especially over imagery.

[Browser evidence](browser.json) · [Interaction assertions](interactions.json) · [Zoom matrix](HERO-RESPONSIVE-FIX.md) · [Contact verification](PROJECTS-UPDATE.md)
