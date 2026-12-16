# MAHDIXO portfolio release candidate

16 December 2026 · Local branch redesign/mahdixo-002 · Base de6692c · Approval pending

[Local preview](http://127.0.0.1:4873/) · [Desktop](screenshots/after-desktop.png) · [Mobile](screenshots/after-mobile.png) · [Printable résumé](../../resume.html) · [Download CV](../../Mahdi-Ghaderi-CV.pdf)

## Result

The original static portfolio now leads with Technical SEO Specialist. Automation and web development appear beneath that role. Six projects, two work entries, education, language skills and contact methods remain. The site uses the original Pages publishing model and requires no browser-side packages or server application.

| Area | Baseline | Candidate |
| --- | --- | --- |
| Hero | Initials and three competing specialties | Supplied portrait, focused headline, project jump, CV download and contact links |
| Work | Six cards including a private code destination | Six descriptions, four public destinations and two private labels |
| Résumé | Print page only | Print page with main landmark and one-page tagged PDF generated from the existing content |
| Search | Basic Person and partial social cards | Connected Person, WebSite and ProfilePage, social image, sitemap and robots policy |
| Local mobile performance | 100 in one run | 98 median, runs 96, 99, 98 |
| Local desktop performance | 100 in one run | 100 median, runs 87, 100, 100 |
| Accessibility, best practices, SEO | 100, 96, 100 on homepage | 100, 100, 100 in all candidate runs |

Median LCP was 1.518 s mobile and 0.411 s desktop. Median CLS was zero on each. The heavier portrait and font increased the response weight. Real-user INP is unknown. The first desktop run missed the performance target. See [timings and run variability](06-PERFORMANCE-REPORT.md).

## Files and checks

- Updated index.html and resume.html. Added site.css, site.js, manrope.woff2, Manrope-LICENSE.txt, Lucide-LICENSE.txt, mahdi-520.webp, mahdi-844.webp, share.jpg, icon.svg, apple.png, Mahdi-Ghaderi-CV.pdf, robots.txt, sitemap.xml, _config.yml and the reports directory. CNAME and the reference PNG are unchanged. The original résumé remains in the base commit.
- No existing package scripts, TypeScript or build step. HTML validation passed on both documents. Node syntax validation passed. Stylelint found no empty blocks, invalid hex values, unknown properties, duplicate declarations, unknown units or unknown pseudo-classes under the selected checks.
- The preview returned byte-identical responses for all 15 public assets checked, including HTML, icons, styles, scripts, fonts, licenses, crawl files, CV and social image. A missing URL returned 404. The final JSON-LD graph parsed and all three entity links and canonical origins matched. Local validation cannot exercise GitHub's hosted build.
- Chrome and Playwright covered both pages at eight widths from 320 to 1920 px. No detected text collisions, horizontal overflow, console errors or axe violations. Downloads matched the PDF bytes. No direct PDF accessibility certification or physical-device test.
- Source review found no tracking, secrets, client code URLs, data collection or external runtime scripts. Only the supplied professional email and public profile appear in identity data. No untrusted input is rendered. The project has no backend. No changes were made to GitHub permissions or production settings.

## Review and release

Run `node D:\MAHDIXO-002\preview.cjs` if the local server has stopped. Keep the original checkout path. The optional static ZIP contains the public files and CNAME without design sources or reports. Use the repository for GitHub Pages.

One employer link timed out. All four public project destinations and the GitHub profile responded. HTTP still serves the live site without an HTTPS redirect. Review the preview and approve release before changing hosting settings or merging. Keep main at its existing revision until approval. After release revert the release commit through a reviewed branch if rollback is necessary.

[Initial inspection](01-INITIAL-AUDIT.md) · [Skill coverage and gaps](02-SKILLS-USED.md) · [Design choices](03-DESIGN-DECISIONS.md) · [Search checks](05-SEO-GEO-AUDIT.md) · [Browser evidence](07-QA-RESULTS.md) · [Deployment and rollback](08-DEPLOYMENT-READINESS.md)
