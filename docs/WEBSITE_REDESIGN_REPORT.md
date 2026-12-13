# NovaHelm Studios — implemented Cyberpunk game-menu theme

The user explicitly selected the actual Cyberpunk 2077 in-game menu after rejecting the first mint theme and the later graphite/ivory proposal. This direction is now implemented throughout the site, not just presented as a plan. The website is on `feature/studio-website-redesign`; no push, merge, publication, DNS or email-service changes were made. The unrelated Unreal/Diversion project was not edited.

## Visual implementation

- Yellow NovaHelm logo, coral-red menu labels and frames, cyan outlined current/hover/focus selection, deep red/black translucent surfaces.
- Locally hosted Rajdhani UI type and Play reading text. Inter, generic tight-tracked slogans, and the drawn hospital corridor were removed from the interface.
- Angular panel/action corners, compact uppercase headings, restrained static scanlines and background linework; no flashing, audio, fake boot screen or fake terminal commands.
- Official Stillness Below title artwork occupies the homepage product panel. Verified genre, development state and release status replace the previous oversized studio slogan.
- The shared shell, Games, flagship, Studio, Media, Press, Contact, Updates, Privacy, legacy pages and 404 all use the new design system.
- “Built in Pakistan” and shared location branding remain removed. Factual Studio/Press descriptions retain the original brief's location information.

Reference: [actual in-game main menu](https://interfaceingame.com/screenshots/cyberpunk-2077-main-menu/). Captured evidence: design/revision-evidence/cyberpunk-game-menu.jpg. The screenshot is research documentation; its artwork is not used as website imagery. Earlier style proposals are marked superseded.

![Current desktop homepage](screenshots/after-home-1440.jpg)
![Current mobile homepage](screenshots/after-home-390.jpg)
![Original website](screenshots/before---1440.jpg)

## Content and technical work retained

Stillness Below is the sole featured game. Genesis and its generated route are removed; obsolete links reach the custom 404. Useful legacy project/about URLs remain. The public email is contact@novahelmstudios.com. No invented releases, platform endorsements, studio statistics or article dates were added.

Next.js/React/TypeScript static architecture, domain metadata, sitemap, robots, structured data, local fonts and responsive images remain. Next.js was security-patched to 15.5.29, affected transitive dependencies patched, and unused animation/icon/font packages removed. Final registry audit reports zero known advisories. The existing deployment workflow is preserved; CI checks lint, build, types and exported references. The CNAME and canonical domain use novahelmstudios.com.

## Validation

Build/lint/types/format pass. Static integrity: 15 HTML artifacts and 318 local references, zero errors. Full browser suite: 120 layout checks, 21 axe runs, nine interaction groups, no reported errors. Final targeted font/contact checks: nine additional page/viewport runs pass. Current mobile Lighthouse: 99 performance and 100 accessibility/best-practices/SEO on home and flagship; LCP ~2.18s, CLS 0, TBT ~17ms. These are local lab measurements, not production guarantees.

Details: [testing](engineering/testing-report.md), [performance](engineering/performance-audit.md), [accessibility](engineering/accessibility-audit.md), [current design tokens](design/design-system.md), [architecture](engineering/architecture.md), [deployment](engineering/deployment.md).

## Remaining limitations

Approved gameplay screenshots, trailer, full press archive and a verified Steam URL are still needed. The real itch.io project URL is used rather than a fabricated wishlist link. Planned mechanics and unannounced platforms/releases are labelled accordingly. No physical-device, screen-reader, production CDN or real-user INP assessment was performed. Some sources in the earlier broad research were inaccessible; access limitations remain documented in design/research.md.

Run `pnpm preview` for the static site at http://127.0.0.1:3001. The implementation is ready for local review. It has not been published.
