# SEO and website improvements

Implemented 16 December 2026. Local implementation; not deployed.

## Metadata and crawling

All eight public pages have unique titles/descriptions, canonical production URLs, Open Graph metadata with 1200×630 PNG images and alt text, and Twitter/X large-image cards. Studio, Stillness Below and BadBot have distinct sharing cards. Shared metadata helpers and typed project records live in `lib/site.ts`. No invented keywords, ratings, release dates, platform claims, prices or verification tokens are included.

The homepage includes Organization and WebSite JSON-LD; game pages include VideoGame JSON-LD reflecting visible content. Organization identity uses the official studio URL, logo, contact email and existing public social profiles. Structured data is descriptive; it does not guarantee special Google results. Game structured data is not an asserted Google rich-result type.

`app/sitemap.ts` lists only current public pages. `app/robots.ts` references it. Trailing slashes match generated directory indexes. Genesis is absent from data, links and export. Unknown URLs have a custom 404 page with noindex. `public/CNAME` supplies the intended domain for a future Pages deployment; no DNS or live settings were changed.

Preview workflow builds use `SITE_ENV=preview`: all page metadata is noindex/nofollow, robots disallows crawling, and the sitemap is empty. Always rebuild without this flag for production. This protects preview indexing, not confidentiality.

Optional `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` build variables are supported; see `.env.example`. Actual ownership verification and sitemap submission require the owner's search-engine accounts. Those account operations have not been performed.

## Visible and technical changes

- Original horizontal website structure, logo, Inter and green identity retained.
- Homepage features Stillness Below with the studio's official title artwork, premise, status and detail link. Static homepage server rendering removes the former animation dependency.
- Project cards have permanently visible links, proper heading hierarchy and mobile-safe spacing. Project detail and metadata use typed async params and one shared data source.
- Stillness Below links to its official itch.io page; planned features remain explicitly planned. BadBot release status is described as unannounced rather than invented.
- Mobile navigation has a disclosure, active route, Escape-to-close and focus return. Primary content is keyboard-focusable through the skip link.
- Inter is served locally in three weights with its license; duplicate external font requests are removed.
- Existing background converted from a 2.2MB PNG to an approximately 59KB WebP. Source PNG retained for reproducible asset generation.
- Framework updated from Next 15.3.3 to 15.5.29. Audit-driven overrides patch transitive build dependencies. A future major-version migration remains separate work.
- Correct static preview commands replace obsolete next export/next start scripts. CI checks lint, build, types and exported SEO.

## Commands

Use Node compatible with the package dependencies and pnpm 10 (CI) or 11 (local settings also provided).

```
pnpm install --frozen-lockfile
pnpm lint
pnpm build
pnpm typecheck
pnpm test:seo
pnpm preview
pnpm test:browser
```

Browser checks require Microsoft Edge installed, or change the test's channel to an installed Playwright browser. `pnpm assets` regenerates PNG sharing cards and the background WebP. The title artwork derives from the studio-owned image on the official itch.io page, preserved from the prior research archive.

## Release checks still requiring production

After an approved deployment, verify HTTPS/custom-domain behavior, actual 404 status, canonical URL redirects, Search Console ownership and sitemap submission, social crawler fetching, and field performance. Local checks cannot establish indexing, ranking, mail delivery or real-user Core Web Vitals. No live deployment is included in this change.

## References

- https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- https://nextjs.org/docs/app/guides/static-exports
- https://developers.google.com/search/docs/appearance/structured-data/organization
- https://novahelmstudios.itch.io/stillness-below

## Validation results

Production build, lint, TypeScript and exported SEO checks passed. Eight public pages were tested at 320, 390, 768 and 1440px (32 combinations): no automated WCAG A/AA violations, horizontal overflow or broken images. Mobile disclosure open/close/Escape/link behavior and Genesis HTTP 404 were verified. Screenshots and machine-readable browser results are in `docs/verification/`. Preview metadata's noindex flag was separately checked; the preview workflow itself has not run remotely.

The final dependency audit reports zero known advisories. Homepage first-load JavaScript is approximately 106KB in Next build output versus 143KB before this change. This is a build estimate, not field performance. No new Lighthouse or real-user Core Web Vitals measurement is claimed. Automated accessibility results do not replace a screen-reader review.
