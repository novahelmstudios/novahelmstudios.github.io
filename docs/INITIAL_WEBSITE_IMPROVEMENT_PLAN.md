# NovaHelm Studios — improve the original website

Date: 15 December 2026. Status: proposal; no proposed improvements implemented.

## Decision and restoration

Restore the original website at commit `5811e15`. Preserve the discarded redesign on `archive/rejected-redesign-2026-12-15`. Keep the original logo, horizontal navigation, green identity, Inter typography, and ordinary website structure. All subsequent work should improve this foundation in small reviewable changes. No Cyberpunk interface, decorative console language, or “Built in Pakistan” branding.

The source audit below is against the original files, not the rejected redesign. Its Lighthouse scores do not apply to this version. Live deployment and DNS are unchanged.

## Research and implications

- [Frictional Games](https://frictionalgames.com/): explicit game destinations, a current game action, and dated updates. Apply clear game discovery; do not build a news section without real updates.
- [Red Barrels](https://redbarrelsgames.com/): named games, distinct descriptions, artwork and detail-page actions carry the content. Apply that hierarchy to Stillness Below; its large studio content volume is not a template for this small studio.
- [Official Stillness Below listing](https://novahelmstudios.itch.io/stillness-below): confirms active development and explicitly labels features as planned. Preserve that distinction, link to the real listing, and avoid presenting a demo, release date or Steam wishlist as available without evidence.
- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports) and [dynamic routes](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes): keep static hosting, generate known game routes, use the supported asynchronous params contract, and test exported URLs directly.
- [Next.js support policy](https://nextjs.org/support-policy): use a supported, patched release. Next 15 maintenance ends 31 January 2027 according to the current policy. Plan a tested Next 16 migration, with a current security patch first if migration takes longer.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): measure text contrast, visible focus, keyboard access, reflow, and target size. Automated scans alone cannot certify accessibility.
- [Google performance guidance](https://developers.google.com/speed/docs/insights/v5/about): target LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile when field data exists. Use repeatable mobile lab tests while traffic is insufficient; do not substitute Lighthouse TBT for measured INP.

These are content and engineering references. Specific palette and layout recommendations below are design judgments based on the original source, not claimed visual measurements of reference sites.

## Audit: concrete issues and fixes

| Priority | Evidence in original source | Proposed fix | Acceptance |
|---|---|---|---|
| P0 | package.json pins Next 15.3.3; build-only CI | Update supported framework/runtime dependencies in an isolated change; audit lockfile and add type/lint/build gates | Frozen install, typecheck, lint and export pass; relevant advisories resolved or documented |
| P0 | export script calls removed next export; start uses next start despite output: export | Remove obsolete export command, use an explicit static preview server; pin tool versions | Documented install/build/preview works from a clean checkout |
| P0 | projects/[slug] reads params synchronously and uses any | Await typed params in page and metadata; shared project records; real notFound handling | Every intended game deep link loads on exported hosting; unknown routes produce 404 |
| P0 | Projects and detail route repeat project records; Genesis and BadBot restored with baseline | Apply original content brief: Stillness Below is the sole flagship, remove Genesis from public content, keep BadBot out of current game promotion | No contradictory statuses or retired links; no fabricated replacement content |
| P1 | Homepage headline and Featured paths cards explain the website rather than show the game | Keep two-column layout; put studio introduction left and a substantial Stillness Below feature right | Visitor immediately sees studio name, game, genre, development status and a clear next action |
| P1 | Orange/emerald gradient headings, translucent panels, shadows and pills appear throughout | Consolidate restrained green/charcoal tokens and component variants | Consistent color roles across home, project, studio, contact and mobile |
| P1 | CSS @import and layout stylesheet both request Google Inter despite installed local font package | Serve Inter locally with next/font; only needed weights | No Google font requests; text renders promptly; no font-driven layout jump |
| P1 | body loads 2.2MB bg.png; repeated backdrop blur and whole-home framer-motion client boundary | Measure image usage, optimize decorative background, reduce blur; server-render static content with small interaction islands | Smaller transferred bytes/JS than baseline, readable no-JS content, repeatable mobile measurements |
| P1 | Mobile navbar stacks logo, Contact and four route pills; no active route | Compact accessible disclosure below suitable breakpoint; active aria-current, Escape and focus handling | Keyboard and touch checks at 320–1440px; no content obscured by sticky navigation |
| P1 | About/Studio repeat general principles; Careers says no hiring but offers an application action | Give About/Studio distinct content or consolidate with old URL compatibility; make Careers unambiguous and move to footer if inactive | Navigation reflects actual content; no misleading recruitment |
| P1 | Gmail appears in Contact, About, Careers and footer | Centralize approved contact@novahelmstudios.com, domain and social URLs | All public addresses agree; mailto opens correctly; verify mailbox separately before launch |
| P1 | Basic global metadata, absent per-page metadata on several routes; no sitemap/robots/CNAME in baseline | Unique titles/descriptions, canonical URLs, social image, sitemap/robots, truthful structured data and custom 404 | Inspect generated HTML, sharing card, sitemap links and deployed host behavior |
| P2 | Focus and skip link already exist; reduced-motion CSS exists but JS motion is not explicitly integrated | Retain good foundations; test focus transfer, contrast on imagery and Framer reduced motion | WCAG AA-oriented manual review plus automated scans; 200% zoom and reduced motion work |
| P2 | Preview workflow uploads an artifact but does not host a preview | Label accurately, document local preview; optionally add hosted PR previews if needed | Reviewers know exactly what has and has not been deployed |

## Visual specification to prototype

Preserve the original identity; improve consistency instead of switching themes.

| Role | Proposed value | Use |
|---|---|---|
| Background | #101614 | Main charcoal with a slight green cast |
| Surface | #19231F | Readable cards and header |
| Primary text | #F2F5F3 | Headings and body |
| Secondary text | #B4C0B9 | Supporting text |
| Accent | #63C69A | Links and primary actions |
| Text on accent | #101614 | Solid button labels |
| Border | #33463C | Quiet separation; not a focus indicator |
| Focus | #A5F0CD | Clearly visible keyboard focus |

Treat these as candidate tokens pending contrast checks on final rendered surfaces. Use flat heading text; remove the orange gradient from functional text. Keep existing logo colors. Use one primary filled CTA and one quiet secondary action. Reduce rounded-3xl cards to a consistent 12–16px radius, buttons to 8–10px; reserve pills for actual statuses. Keep background artwork only where it supports the composition and its provenance is established; place text on sufficiently opaque surfaces.

Keep Inter: body 16–18px with 1.55–1.7 line height; desktop hero 48–64px, mobile 32–40px, section titles 28–36px, labels 13–14px. Use weights 400/500/600/700; avoid ultra-bold type everywhere, gradient lettering and excessive tracking. Limit paragraph width to about 60–70 characters. Use a coherent 4/8px spacing scale, a 1200px maximum content container, and 20–24px mobile gutters where screen width permits.

## Page-by-page plan

1. Home: retain recognizable horizontal header and two-column structure. Replace generic Featured paths with Stillness Below title artwork, one factual sentence, status, and View game. Short studio introduction plus contact action. Remove filler chips and duplicate navigation cards.
2. Projects: one prominent current game; don't pad the page with empty cards. Keep existing /projects path to minimize churn.
3. Stillness Below: title, short premise, accurate development facts, confirmed/planned distinction, real itch.io link, contact. Add approved screenshots and trailer only when available. Do not generate fake gameplay.
4. About/Studio: concise human studio description; specific Unreal workflow where useful. Remove broad engineering slogans and repeated values. Preserve old URLs if consolidated.
5. Contact: show selectable official email, copy or mailto action, relevant inquiry guidance and verified social links. Retain static approach; no backend needed for an email link.
6. Careers: clear no-open-positions state. Remove speculative role cards/application language unless the studio actually accepts expressions of interest.
7. Footer: small utility navigation, contact and verified socials; no geographic branding.

## Delivery sequence and review gates

1. Baseline: build restored site; record desktop/mobile screenshots, route inventory, console/errors, page weight, accessibility findings and three-run mobile performance median. Separate environment failures from product defects.
2. Foundation: tooling/security, typed route data, link/content correctness, domain/email configuration. Preserve visual layout during this step.
3. Design checkpoint: produce one improved homepage at desktop and mobile using this specification. Review that concrete example before applying visual changes site-wide. This checkpoint follows the user's request for a plan and avoids another unreviewed full-site restyle.
4. Apply agreed components and content to the remaining pages; optimize real assets and fonts.
5. Release validation: clean install, lint/type/build, internal link/asset crawl, route reloads and unknown-route 404, keyboard/menu/focus/zoom/reduced motion, browser scans and desktop/mobile screenshots. Compare lab performance with original baseline; fix regressions.
6. Deploy only after the reviewed result is accepted. Check canonical domain, Pages configuration, DNS/TLS, redirects, social previews and actual email delivery at launch. Keep a known-good release available for rollback.

## Restoration verification

The restored original Next 15.3.3 production build completed successfully and exported its original routes. Home reports 143KB first-load JavaScript in the build output; this is a build estimate, not measured network transfer or a Lighthouse score. The installed pnpm 11 reported blocked optional dependency build scripts during installation; compilation and export nevertheless succeeded. Reproducible package-manager setup remains part of the foundation work.

## Scope and limitations

Use the existing Next.js/TypeScript/Tailwind static architecture. No database, authentication, CMS or new form backend is justified by current requirements. Separate backend work only if a real newsletter, form workflow or frequent nontechnical publishing requirement emerges.

Restoration intentionally restores old content and dependencies too; those are baseline defects to fix next, not endorsed production settings. Existing website code and source research support this plan; no comprehensive new browser/accessibility/performance certification is claimed for the restored site. Missing approved game imagery remains a content dependency, not a reason to invent media. No deployment, DNS change or external message is part of this planning task.
