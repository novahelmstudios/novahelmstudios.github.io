# NovaHelm Studios website redesign

> Design feedback: the first theme was rejected as too AI-like. Location branding has been removed. A new [research-backed revision plan](design/revision-plan.md) and [colour/type study](design/revision-study.html) now supersede the first creative direction. The new theme is proposed, not yet implemented.

Implemented in a separate clone of the supplied website repository, on `feature/studio-website-redesign`. The original shared Unreal/Diversion project was not edited. Website version control remains Git, as in the supplied GitHub repository; it was not imported into Diversion. No push, merge, live publication, or DNS change has been performed.

## Before and after

Original: generic gradient/card presentation, three unrelated portfolio entries including the retired project, limited flagship identity, duplicate remote/local font approaches, old Gmail contact, missing canonical/domain SEO coverage, and legacy async-param warnings. Baseline desktop and mobile screenshots were captured before edits. The original production baseline was inconclusive due to local runtime/build interference; see the testing report.

![Original homepage](screenshots/before---1440.jpg)
![Redesigned homepage](screenshots/after-home-1440.jpg)
![Redesigned mobile homepage](screenshots/after-home-390.jpg)

## Direction and implementation

Selected the hybrid futuristic game-menu direction after comparing tactical cyberpunk and industrial cinema. Real URLs, numbered menu rail, mint selected states, tightly composed display typography, short technical labels, original abstract atmosphere, and editorial secondary pages make the interface distinct without imitating a copyrighted game menu. See [research and access limitations](design/research.md) and [design system](design/design-system.md).

Delivered homepage; games listing; dedicated Stillness Below story/development/facts page; studio; approved public media downloads; press information; functional email contact; privacy; maintainable typed news collection; careers status; useful legacy URLs; custom 404. All contact actions use contact@novahelmstudios.com. Studio identity is based on the brief, not invented headcounts, awards or partners.

Stillness Below is the sole featured game. Genesis and the obsolete dynamic catalog were removed from generated routes and SEO; BadBot is also absent from the featured portfolio. Old unsupported project links recover through the custom 404. There were no identifiable Genesis-specific media files in the original public asset list. Historical baseline screenshots and internal regression checks mention the removed route, but are not exported as website content. Git history was not rewritten.

## Technical outcome

Next.js/React/TypeScript static stack retained. Security updated Next.js 15.3.3 → 15.5.29 and patched affected transitive packages using documented overrides. Removed unused animation/icon dependencies. Existing Tailwind tooling remains available, while the new design system uses native CSS. Final registry audit reports zero known advisories. Existing deployment workflow is unchanged; CI now checks lint/types/export integrity.

Local fonts, responsive WebP title assets, image preload, unique metadata/canonicals, PNG sharing card, Organization/VideoGame structured data, sitemap/robots, apex-domain CNAME, semantic structure, focus states, reduced motion and touch-friendly disclosure were implemented. No analytics, forms backend, API routes, server actions, middleware, runtime optimizer, or third-party embeds added.

## Verification

- Production build, lint, TypeScript, formatting, and static integrity checks pass.
- 15 HTML artifacts and 315 local references checked; no broken local references.
- 120 layout checks across 12 viewport/orientation combinations pass.
- 21 axe runs report zero detected violations; nine keyboard/navigation/history/fallback interaction groups pass.
- Final mobile Lighthouse on home and flagship: 100 performance / 100 accessibility / 100 best practices / 100 SEO; LCP ~1.05s, CLS <0.002, TBT 14–17ms.
- pnpm 10 frozen lockfile compatibility checked; production CDN and GitHub Actions execution remain unverified until publication.

These are lab measurements, not field guarantees. Earlier performance runs were lower and are discussed in the [performance audit](engineering/performance-audit.md). Automated accessibility is not a complete compliance assessment. Detailed evidence: [testing report](engineering/testing-report.md), [accessibility audit](engineering/accessibility-audit.md).

## Remaining content and research limitations

No verified Steam listing, trailer, gameplay gallery, transparent vector game logo, or downloadable approved press archive was found. The actual studio itch.io page is used instead of a fabricated wishlist. Mechanics are explicitly described as development direction/planned; platforms and release remain to be announced. Existing public title artwork is optimized for display; no fake screenshots or AI gameplay were created. Original interface art is visibly labelled not gameplay.

The required studio websites were opened as documents, and selected references visually inspected. Several UI/archive/design-gallery sources were blocked or unavailable, and not every external reference received full interactive desktop/mobile review. Those research requirements remain partial and are documented honestly in the research file. This does not block reviewing the implemented site, but should not be described as an exhaustive research audit.

Before a media-complete launch, supply the approved imagery/trailer/Steam URL and platform announcements described in [asset requirements](design/asset-requirements.md). Recheck social destinations, production headers, direct deep links/404 and field performance after deployment. Consider physical-device and assistive-technology review. No external publication is implied by local build readiness.

## Handoff

Run `pnpm preview` to view the static build at http://127.0.0.1:3001. Read [deployment](engineering/deployment.md) for the preserved GitHub Pages process, [architecture](engineering/architecture.md) for content maintenance, and [information architecture](design/information-architecture.md) for route preservation. The implementation is committed locally on the feature branch and ready for code/content review; remote review and publication are separate actions.
