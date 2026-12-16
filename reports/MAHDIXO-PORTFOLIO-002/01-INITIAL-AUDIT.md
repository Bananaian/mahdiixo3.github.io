# 01 · Baseline audit

Inspected 16 December 2026. The comparison point is the latest successful Pages build at the time of inspection, commit [de6692c](https://github.com/Bananaian/mahdiixo3.github.io/commit/de6692c823f55773af7c004bb9dd44a408226605). Read-only GitHub API checks confirmed that the public repository belongs to Bananaian. Its default branch is main. The initial fresh checkout was clean and tracked origin/main. Work was isolated on redesign/mahdixo-002. No local changes needed stashing.

## Original site

| Source | Original state | Design and engineering implications |
|---|---|---|
| index.html | 11,219 bytes in Git. Static English markup with three inline style blocks, later overrides, a red/orange gradient hero and large MG lettering. | Keep direct HTML delivery. Use a consistent stylesheet and give technical SEO clear priority over automation and development. |
| Navigation | Skip link, keyboard focus and reduced-motion rules. Three links wrapped on narrow viewports. | Keep keyboard access and make the mobile navigation deliberate. |
| Search | One H1 with three specialties, description, canonical HTTPS root, partial Open Graph fields, Person JSON-LD. No social image, X card, icons, sitemap or crawl policy. | Narrow the job title, complete sharing metadata and connect the profile and website entities. |
| resume.html | 2,562 bytes. Browser print action, noindex, public email, GitHub, Iran, work history, projects, skills, education and languages. | Preserve print and save capability. No PDF was tracked. No private contact details appeared beyond the intended professional contact information. |
| Technical SEO Portfolio Hero.png | 1,848,937-byte design reference, unused by the live HTML. No separate portrait or project screenshots in the original tree. | Use the supplied design as guidance. Keep the complete reference out of page rendering. |
| CNAME | mahdixo.cv | Preserve the exact domain and root publishing path. |

The source tree contained only those four files. There was no framework, package manifest, build command, test suite, linter, TypeScript configuration, Actions workflow or repository-specific AGENTS.md or SKILL.md. The existing GitHub Pages source requires no bundler.

## Content evidence

The homepage named Deev Travel, Golvazhe Saffron, SEO Analytics Bot, Hamso Platform, TourMaker and MOOZ HQ. Four have public destinations. The Hamso GitHub link was labeled private and unsuitable for a public call to action. The source also identified Deev Travel and Samin Rayaneh Pouyan as employers. The résumé attributes a prior 360px layout-shift comparison to Golvazhe. That historical measurement belongs to the storefront and supplies no evidence of the portfolio's own performance. No new client outcomes were inferred.

See [release checks](08-DEPLOYMENT-READINESS.md) for the original live HTTP responses, DNS observations and external URL checks. No historical field metrics were supplied. The redesign's laboratory results are in [performance](06-PERFORMANCE-REPORT.md).
