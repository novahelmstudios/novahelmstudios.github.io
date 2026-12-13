# Performance audit — implemented Cyberpunk menu theme

13 December 2026. Lighthouse 13.8, headless Microsoft Edge, production export served on loopback. Mobile emulation 412×823, simulated 150ms RTT / 1638.4 Kbps / 4× CPU slowdown. The browser suite was stopped before the final performance run.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 99 | 100 | 100 | 100 | 2.18s | 0.0000 | 17ms |
| Stillness Below | 99 | 100 | 100 | 100 | 2.18s | 0.0000 | 18ms |

Rajdhani 500/600/700 and Play 400 are Latin WOFF2 files delivered through next/font/local with automatic preloading. Unused Inter was removed. The title uses responsive 480/840 WebP assets; the social card uses a PNG rendered with the actual fonts and official logos. No remote fonts, runtime animation library, third-party embed, or video payload is loaded. Static linework/scanlines replace the corridor image. Next reports ~106KB compressed first-load JS, including ~103KB shared framework code.

The first measurement of this theme scored 86 on the flagship (494ms TBT) and 99 on home. After font delivery was moved to preloaded local fonts, both final runs scored 99 with ~17ms TBT. This is a controlled observation, not proof of causation or a guarantee against browser/host variation. Full reports and settings are retained in lighthouse/.

These are lab results. TBT is not real-user INP. No real-device performance, deployed CDN behavior, production Core Web Vitals, or field INP was measured. Re-test after adding approved gameplay art or a trailer. No tracking was added.
