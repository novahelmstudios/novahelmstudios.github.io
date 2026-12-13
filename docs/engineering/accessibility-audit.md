# Accessibility audit

Target: WCAG 2.2 AA. Automated checks are evidence of specific detectable rules, not a claim of complete conformance.

Implemented semantic page landmarks, a single h1 per page, a keyboard skip link, focus-visible outlines, real links, accessible names, meaningful image alternatives, aria-current selection, a labelled mobile disclosure with aria-expanded/controls, Escape-to-close with trigger focus restoration, reduced-motion rules, and no autoplay audio/video. The navigation is not a modal, so it intentionally does not trap focus. Native image links support opening full artwork and downloading source assets without a focus-management-heavy lightbox.

Palette contrast against #090d0e: primary #edf1e9 ≈17:1; secondary #a4b2ab ≈9:1; accent #8ce4cc ≈13:1. Dark action text #092019 on mint also exceeds AA. Borders and environment art are decorative, not the sole indicators of state.

Playwright/axe covers primary pages at 390px and 1440px plus the expanded mobile menu. Specific counts/results are recorded in `browser-results.json` and the final testing report. Manual screenshot review covered desktop, tablet and mobile. Keyboard checks cover skip link, mobile disclosure, Escape, and standard route navigation. No motion is required to understand content.

Limitations: no physical-device, screen-reader, forced-colors, switch-control, or magnification-user evaluation was performed. Supporting technical labels are intentionally compact (10px; nonessential mobile artwork captions 9px) and may benefit from a larger-type preference in future. A fully closed mobile menu needs JavaScript; main content is static HTML. Do not publish an unqualified compliance badge.
