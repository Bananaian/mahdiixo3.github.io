# 08 · Deployment readiness

**Awaiting owner review.** No production merge, push, Pages build, DNS change or hosting configuration change was initiated for this redesign. Checks below describe the deployed baseline on 16 December 2026. The local candidate is separate.

## Hosting and routing

- GitHub API checks of the repository, Pages configuration and latest build confirmed [Bananaian/mahdiixo3.github.io](https://github.com/Bananaian/mahdiixo3.github.io), Pages enabled, legacy branch build, main at /, custom domain mahdixo.cv. The latest build succeeded at de6692c823f55773af7c004bb9dd44a408226605.
- Resolve-DnsName returned apex A records 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153. The www CNAME was bananaian.github.io.
- GitHub reported an approved TLS certificate for the apex and www, expiring 16 March 2027. HTTPS requests succeeded with certificate verification enabled. **Enforce HTTPS is off.** The HTTP homepage still serves a duplicate page. Enable the setting with owner approval and verify the redirect. The HTTPS canonical alone cannot redirect traffic.

| Production GET before redesign | Observed result |
|---|---|
| https://mahdixo.cv/ | 200, 11,219 bytes |
| https://www.mahdixo.cv/ | 301 to https://mahdixo.cv/, then 200 |
| http://mahdixo.cv/ | 200, no redirect |
| /resume.html | 200, 2,562 bytes |
| /robots.txt and /sitemap.xml | Both 404 on the old version |
| /mahdixo-002-absent-page | 404 as expected |

## Public destinations

GET requests used curl with redirect following and normal TLS verification. Each successful external destination below returned 200 directly. A successful landing page confirms reachability only. No bot command, transaction or message was sent.

| Destination | Result |
|---|---|
| https://deevtravel.com/ | Travel site loaded |
| https://golvazhesaffron.ir/ | Saffron storefront loaded |
| https://t.me/AnalyticsDeevSpecialbot | Telegram launch page matched the bot name |
| https://t.me/Hamsooo_bot | Telegram launch page matched the bot name |
| https://github.com/Bananaian | Profile loaded |
| https://saminrayane.ir/ | Inconclusive. DNS resolved to 45.94.255.189. HTTPS timed out at 40, 30 and 22 seconds. HTTP and www also timed out. Recheck from a second network before relying on the employer link. |

## Preview and release

Open [the local preview](http://127.0.0.1:4873/) while the server is running. If the preview has stopped, one alternative from the repository root with Node and npm is the following PowerShell command sequence. It downloads a development-only static server if needed.

~~~powershell
$env:TEMP = $env:TMP = (Split-Path -Parent $PWD.Path)
$env:npm_config_cache = Join-Path $env:TEMP 'cache'
npx --yes http-server . -a 127.0.0.1 -p 4873 -c-1
~~~

1. Review [QA evidence](07-QA-RESULTS.md), [performance results](06-PERFORMANCE-REPORT.md), the résumé, the portrait and mobile screenshots. Confirm approval before publishing.
2. Fetch the latest main and review any changes since de6692c. Keep the root CNAME file, HTML, styles, scripts, public media, icons, sitemap and robots policy together. Keep local tooling and private QA material out of publication. Check the staged diff and ensure it contains no credentials.
3. Only after approval, merge the reviewed change to main. GitHub Pages builds from the root. There is no separate dist upload. Check the Pages build result and compare its commit to the reviewed merge.
4. Repeat the HTTP probes above. Expect 200 for the homepage, résumé, all referenced assets, robots.txt and sitemap.xml. Verify the latter two contain their intended text and XML. Keep the missing-path 404. Recheck www and HTTP redirection, the HTTPS canonical, share image, print action and mobile navigation. Check the sitemap and homepage in Search Console if authorized access is available.

## Rollback

Before release, leave main untouched and stop the preview to abandon the candidate. After release, create a rollback branch from the latest main. Revert the release squash commit with `git revert <release-sha>` or a true merge commit with `git revert -m 1 <merge-sha>`. Review and merge the revert through the same approved process. Verify that Pages built the revert, CNAME is intact, and the prior page and résumé respond correctly. Preserve intervening work. No history rewrite is required. A code revert leaves hosting settings unchanged.
