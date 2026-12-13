# Testing report — Cyberpunk menu implementation

13 December 2026. Feature branch: `feature/studio-website-redesign`.

| Check | Result |
| --- | --- |
| Production build | Passed; Next.js 15.5.29 static export, no runtime routes |
| ESLint / TypeScript / formatting | Passed |
| Export integrity | 15 HTML artifacts, 318 local references, zero errors; canonical domain, sitemap and CNAME verified |
| Full responsive suite | 120 checks: ten pages × eleven requested sizes plus 844×390 landscape; no overflow, broken images, missing h1 or non-200 responses |
| axe | 21 full-suite runs: ten pages at 390/1440px plus expanded menu; zero violations |
| Interactions | Nine groups passed: mobile toggle/Escape/focus, link closing, browser history, active route, skip link, legacy routes, custom 404, reduced motion, static game content without JS |
| Final targeted checks | Nine further page/viewport checks after font preloading/contact wrap refinement: home, flagship, contact at 320/390/1440px; no overflow or axe violations; Rajdhani computed family verified |
| Dependency audit | Zero known advisories after font dependency change |
| CI compatibility | pnpm 10.34.10 frozen lockfile-only validation passed |

Evidence: browser-results.json, cyberpunk-final-checks.json, dependency-audit.json, export-results.json, and Lighthouse HTML/JSON. The full-suite screenshots are in ../screenshots/after-*.jpg. Final home/game/contact captures at 390/1440px were refreshed after the last font/layout refinement.

Visual reference: actual [Cyberpunk 2077 main menu](https://interfaceingame.com/screenshots/cyberpunk-2077-main-menu/), captured in ../design/revision-evidence/cyberpunk-game-menu.jpg. Current appearance follows its red resting menu, cyan outlined selection, yellow branding, dark red panels, angular shapes and game typography. NovaHelm's content and logos remain its own. Reference screenshots are documentation, not public game artwork.

The original site was captured on nine routes at desktop/mobile before the first redesign. Its build baseline was inconclusive due to local runtime/native-module restrictions and overlapping dev/build output; no original production performance score is claimed. It emitted warnings for synchronous dynamic params. The obsolete dynamic portfolio route is removed, with the useful flagship URL preserved.

Limitations: browser automation used Edge/Chromium, not physical iOS/Android devices or screen readers. Axe is not complete WCAG certification. Live GitHub Actions and remote deployment were not run. A verified Steam URL, approved gameplay media and trailer remain unavailable; functional itch.io links and public title artwork are used instead. YouTube resolved with limited content extraction; Instagram's existing official URL could not be independently fetched. No email was sent to test mailbox delivery.
