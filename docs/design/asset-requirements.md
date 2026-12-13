# Asset requirements

The cloned repository contained generic dragons, a sword, studio logos and framework placeholders, but no approved game screenshots, key art, or trailer. These generic assets are not used to imply gameplay. Only existing official studio logos and the title artwork from https://novahelmstudios.itch.io/stillness-below are offered as media.

| Needed | Composition / light | Delivery | Optimization |
| --- | --- | --- | --- |
| Flagship cinematic hero | 2560×1440 minimum; hospital focal point right, dark quiet left for copy; actual approved game capture, low-key practical lighting | PNG master + WebP/AVIF variants 640/1280/1920 | Aim <250 KB desktop, <100 KB mobile; preserve caption-safe crop |
| Gameplay gallery | 1920×1080; varied real gameplay/environment views; no debug HUD or spoilers | Approved captures and descriptive captions | 480px previews, 1280px full views; lazy loading |
| Transparent game logo | 1600px wide transparent master, generous margins removed | SVG if vector or PNG | Optimized PNG/WebP |
| Trailer | Official published URL and verified title/date; poster 1280×720 | YouTube or approved public source with captions | Click-to-load, no autoplay, no mobile background download |
| Press archive | Approved logos, facts, screenshots and usage terms | Versioned ZIP | Show real size/version; never fabricate archive links |

Until these are supplied the site remains functional with the selected Cyberpunk-style menu panels, the official title artwork, and the verified itch.io project link. The earlier corridor SVG is no longer used. No Steam App ID was verified; `lib/site.ts` is the single source for the store action. Platform announcements require verification before changing “To be announced”.
