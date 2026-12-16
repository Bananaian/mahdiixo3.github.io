# Search and AI discoverability audit

16 December 2026 · MAHDIXO · Source revision de6692c

## Live baseline before approval

Direct GET requests without redirect following returned these results. The custom domain in CNAME matches the original HTTPS canonical.

| URL | HTTP status | Interpretation |
| --- | ---: | --- |
| https://mahdixo.cv/ | 200 | Portfolio available |
| http://mahdixo.cv/ | 200 | Both schemes serve content. GitHub Pages HTTPS enforcement is off. |
| https://mahdixo.cv/resume.html | 200 | Separate print view with noindex in the source |
| https://mahdixo.cv/robots.txt | 404 | No explicit crawl guidance |
| https://mahdixo.cv/sitemap.xml | 404 | No XML discovery file |
| https://mahdixo.cv/404-test-mahdixo-002 | 404 | Missing URL returned the expected error |

The previous H1 combined three fields. The head included a canonical link, basic Open Graph information and a standalone Person record, but lacked a social image and Twitter card. The original public page also linked to a private source repository.

## Candidate

The primary phrase is “Technical SEO Specialist” from the approved brief. Mahdi Ghaderi and MAHDIXO establish identity. Automation and development provide context through real work. The description names the storefront performance work and scheduled Telegram reports. These examples come from the original portfolio.

| Intent | Destination | Evidence |
| --- | --- | --- |
| Find Mahdi Ghaderi or MAHDIXO | Home and About | Full name, role and GitHub identity |
| Assess technical SEO and GEO expertise | Expertise and projects | Deev Travel and Golvazhe Saffron |
| Evaluate workflow automation | Projects | SEO Analytics Bot and TourMaker |
| Contact Mahdi | Contact | Professional email and GitHub |

One canonical URL covers the English portfolio. Section fragments are navigation within the page. The sitemap includes only the homepage. Robots allows public crawlers to fetch the site, including the résumé so they can read its noindex instruction.

The ProfilePage identifies the Person as its main entity and belongs to the WebSite published by that same Person. Only the verified GitHub profile appears in sameAs. The share image is described separately in the Open Graph and Twitter metadata. No credentials, aggregate scores, unverified profiles or project source URLs appear in the graph.

An experimental llms.txt would duplicate the only indexable page and create another copy to maintain. It was omitted. The primary source for discovery remains visible HTML supported by linked structured data.

## Checks and limits

- Parsed the proposed head with PowerShell. The decoded title is 62 characters and the description is 158. The description matches both social cards. Display length may vary.
- Parsed JSON and verified all three entity references. Checked each class and property against the [Schema.org vocabulary](https://schema.org/version/latest/schemaorg-current-https.jsonld), including inherited property domains. All matched. This was a local vocabulary check. Rich result eligibility and live search appearance remain untested.
- Parsed sitemap XML and compared its location, the robots sitemap reference, the canonical and all three entity URLs with CNAME. All matched.
- A public English web search sample for `site:mahdixo.cv "Mahdi Ghaderi"` and `"Mahdi Ghaderi" "technical SEO specialist" MAHDIXO` returned no clear portfolio result. This sample cannot establish Google index status. Location and device were uncontrolled. No verified Search Console export, competitor dataset or AI citation history was available. Search volume, difficulty, competitor gaps, rankings and citation changes remain unknown.

## After approval and publication

1. Enable GitHub Pages HTTPS enforcement after checking certificate coverage. Verify that HTTP redirects to the HTTPS canonical and a missing path still returns 404. No hosting setting was changed in this audit.
2. Check the published homepage, robots.txt, sitemap.xml and share.jpg for status 200 and correct content. Check the résumé still carries noindex. Confirm that the social preview shows the intended crop and text.
3. In the verified Search Console property, submit the sitemap and inspect the homepage. Compare the declared and Google-selected canonicals after recrawl. Check the live HTML with the [Rich Results Test](https://search.google.com/test/rich-results).
4. Compare equal 28-day windows once available. Track branded queries separately from technical SEO and automation queries. Record impressions, clicks, CTR and position by device. Only report AI citations with an observed answer and source URL.
