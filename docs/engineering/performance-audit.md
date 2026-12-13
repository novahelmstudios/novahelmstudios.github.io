# Performance audit

Measured 13 December 2026 with Lighthouse 13.8 in headless Microsoft Edge, production `out/` served from loopback. Mobile emulation 412×823, simulated 150ms RTT, 1638.4 Kbps, and 4× CPU slowdown. Final order: flagship then home. Full HTML and settings/metrics JSON are in `lighthouse/`.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 100 | 100 | 100 | 100 | 1.05s | 0.0016 | 17ms |
| Stillness Below | 100 | 100 | 100 | 100 | 1.05s | 0.0004 | 14ms |

Earlier homepage measurements scored 74 with ~1.2–1.5s TBT and a long unattributed browser task. The unoptimized flagship scored 96–97 with 2.7–2.8s LCP. Improvements: crop source title's empty margins, deliver 480/840 WebP variants (25/68KB instead of the 113KB PNG master), high-priority title delivery, preload the CSS hero image, and retain explicit image dimensions. The final runs were performed without the full browser suite running simultaneously. Results varied between passes; the final scores are controlled lab observations, not guaranteed production scores or proof that the unattributed task can never recur.

Next reports ~106KB compressed first-load JS per page, shared framework ~103KB, page component ~0.18KB. No runtime motion library, tracking, external fonts, video payload, or third-party embed. Inter loads only Latin 400/500/700 locally. Original abstract hero SVG is lightweight and never presented as gameplay. Source PNG remains available only for approved media download.

Lighthouse TBT is a lab diagnostic, not INP. Real-user INP, real mobile hardware, cross-continent network behavior, GitHub CDN compression/cache policy, and production Core Web Vitals were not measured. Re-test after deployment and especially after adding official high-resolution art or a trailer. No analytics were added to collect field data.
