# Accessibility audit — Cyberpunk menu theme

Target: WCAG 2.2 AA. Automated checks are evidence of detectable rules, not a complete compliance claim.

The current theme retains semantic landmarks, one h1 per page, skip-to-main focus, standard URL navigation, visible cyan focus outlines, image alternatives, aria-current selection, mobile disclosure state, Escape-to-close with focus return, and reduced-motion support. Menu selection uses text, border and shape as well as colour. Background linework and scanlines are static and decorative. No autoplay audio or flicker.

Calculated flat-colour contrast on panel #1A101A: menu red #FF6068 6.29:1; cyan #69EDF2 13.24:1; secondary #C89CA9 7.75:1; primary text #F3DFE6 14.57:1. Borders are decorative. Real composited pages were also checked by axe.

The current full suite passed 21 axe runs (ten pages at 390/1440px plus expanded mobile menu), 120 layout checks, and nine interaction groups. See browser-results.json. A final contact-email wrapping refinement is checked separately in cyberpunk-final-checks.json.

Remaining limitations: no physical-device, screen-reader, forced-colors, or switch-control evaluation. Core content is static; the closed mobile navigation disclosure needs JavaScript. Small labels intentionally follow the selected game-menu style; body reading uses Play at 15–18px. No compliance badge is claimed.
