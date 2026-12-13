# Testing report

13 December 2026. Source branch: `feature/studio-website-redesign`.

| Check | Result |
| --- | --- |
| Production build | Passed on Next.js 15.5.29; static export, no runtime routes |
| ESLint / TypeScript | Passed; no lint errors or warnings in final build |
| Prettier | Passed |
| Export integrity | 15 HTML files; 315 local references; zero errors; canonical domain and sitemap checked |
| Responsive suite | 120 checks: ten pages × eleven specified resolutions plus 844×390 landscape; zero overflows, broken images, missing h1 or non-200 responses |
| axe | 21 runs: ten pages at 390/1440px plus expanded mobile menu; zero detected WCAG A/AA violations |
| Interaction suite | Nine groups passed: mobile toggle/Escape/focus, link close, browser history, active route, keyboard skip, legacy routes, removed-route 404, reduced motion, static content without JS |
| Dependency audit | Zero advisories in final registry audit; original graph reported 77 advisory findings |
| CI compatibility | pnpm 10.34.10 frozen lockfile-only validation passed; existing deployment workflow preserved |
| Credential pattern scan | 35 source/config/public-text files; no private-key, AWS-access-key, or GitHub-token pattern matches; not a comprehensive security certification |

Machine-readable results: `browser-results.json`, `export-results.json`, `dependency-audit.json`, `final-visual-checks.json`. Browser script: `scripts/browser-checks.mjs`; static integrity script: `scripts/check-export.py`; performance script: `scripts/performance.mjs`.

Baseline: nine original routes captured at 1440×900 and 390×844 (18 files). The original dynamic portfolio route emitted Next async-params warnings. Initial production-build attempts were disrupted by the bundled Node binary's native-module signature restrictions and by overlapping dev/build output; there is no reliable original Lighthouse or successful original production-build baseline. The final source builds successfully using the standard Node runtime. This is an environment limitation, not evidence of an original deployment failure.

Final screenshots: ten pages at desktop 1440px, tablet 768px, mobile 390px (30 files). Final hero compositing/preload changes received an additional six viewport/page checks without repeating unrelated pages. Visual review used the actual rendered pages, not just compilation. Revisions addressed technical label size, persistent rail, trailing-slash and legacy selection, title sizing/margins, image format, hero fetch discovery, and logo background blending.

External links: itch.io game page and studio profile opened successfully; YouTube resolved but returned limited extractable channel information; Instagram could not be independently fetched. Instagram retains the previously published repository URL. No email was sent, no mailbox delivery test performed, and no Steam URL invented. Sources and access limitations are in `../design/research.md`.

Limitations: Edge/Chromium automation only; no physical iOS/Android device or screen reader. Axe does not establish full WCAG conformance. Real-user INP not measured. No approved game video/screenshots or verified Steam URL were available to test. Live GitHub Actions and remote publication were not run. The final artifact is ready for code/content review, not a claim of completed production deployment.
