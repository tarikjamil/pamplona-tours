# WordPress Lighthouse baseline

Captured **2026-12-01** against `https://www.pamplona-tours.com/` with **Lighthouse 12.6.0** (local Chrome for Testing, simulated throttling).

Use these reports to compare category scores and Core Web Vitals once the Webflow site is ready.

## Scores

| Page | Form factor | Performance | Accessibility | Best practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| Home | desktop | 36 | 57 | 52 | 69 |
| Home | mobile | 60 | 41 | 54 | 69 |
| Travel packages | mobile | 69 | 41 | 54 | 77 |
| Contact us | mobile | 59 | 46 | 54 | 85 |

## Files

- `summary.json` — compact metrics + opportunities
- `*-desktop.report.html` / `*.report.json` — full Lighthouse reports
- `*-mobile.report.html` / `*.report.json` — full Lighthouse reports

## Re-run on Webflow

```bash
# Example: mobile home on staging
npx lighthouse@12.6.0 "https://pamplonatours.webflow.io/" \
  --only-categories=performance,accessibility,best-practices,seo \
  --form-factor=mobile \
  --output=json,html \
  --output-path=audits/lighthouse-webflow/home-mobile
```
