# 06 · Performance report

Local lab comparison on 16 December 2026. Lighthouse 13.8.0 ran a fresh navigation for each page and device in headless Chrome on Windows. Both servers served static files over loopback HTTP without compression. The baseline used commit de6692c on port 4874. The preview used port 4873. The default mobile and desktop presets simulate different CPU speeds and network conditions.

| Version | Device | Performance | Accessibility | Best Practices | SEO | FCP ms | LCP ms | CLS | TBT ms | KiB transferred |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| before | mobile | 100 | 100 | 96 | 100 | 1240 | 1240 | 0.0000 | 87 | 11.3 |
| before | desktop | 100 | 100 | 96 | 100 | 263 | 263 | 0.0000 | 3 | 11.3 |
| after1 | mobile | 96 | 100 | 100 | 100 | 912 | 1512 | 0.0000 | 218 | 133.5 |
| after1 | desktop | 87 | 100 | 100 | 100 | 501 | 637 | 0.0010 | 251 | 133.5 |
| after2 | mobile | 99 | 100 | 100 | 100 | 918 | 1518 | 0.0000 | 137 | 133.5 |
| after2 | desktop | 100 | 100 | 100 | 100 | 275 | 411 | 0.0000 | 0 | 133.5 |
| after3 | mobile | 98 | 100 | 100 | 100 | 918 | 1518 | 0.0000 | 176 | 133.5 |
| after3 | desktop | 100 | 100 | 100 | 100 | 257 | 390 | 0.0000 | 0 | 133.5 |
| **Median** | mobile | 98 | 100 | 100 | 100 | 918 | 1518 | 0 | 176 | 133.5 |
| **Median** | desktop | 100 | 100 | 100 | 100 | 275 | 411 | 0 | 0 | 133.5 |

[Recorded scores, settings, resources and findings](lighthouse-summary.json)

## Interpretation

- User targets are 95 or higher in the first three categories, 100 in SEO, LCP at most 2,500 ms and CLS at most 0.1.
- The original page fetched a missing favicon and logged a browser error. The redesign supplies an explicit icon, a self-hosted font and a responsive portrait. The font and portrait account for additional network transfer. The original design reference is absent from the browser request list.
- The table contains one baseline run and three preview runs per device. Each median is calculated independently from all three preview measurements. The first desktop performance score fell below the target at 87 with 251 ms TBT. Timing differences can reflect local system load. The production CDN, cache, connection quality and real devices can all produce different results.
- Field data for the candidate is unavailable before release. A navigation audit reports total blocking time (TBT). It cannot establish interaction to next paint (INP) or verify the 200 ms field target. Check the 75th percentile for each device class in Search Console or CrUX once there is enough traffic after release.
