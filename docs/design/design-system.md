# Design system

> Revision status: the first visual direction was rejected. See [revision plan](revision-plan.md) and [rendered colour/type study](revision-study.html) for the replacement direction.

Tokens live in `app/globals.css`: background #090d0e, surface #111918, text #edf1e9, secondary #a4b2ab, accent #8ce4cc, border #2c3b36. Accent is reserved for selection, primary actions, and short labels. Meaningful text uses text/secondary tokens; borders are decorative.

Inter is hosted locally through the existing @fontsource package (SIL Open Font License; license retained in package). We selected its readable forms over more ornamental Oxanium / Chakra Petch treatments. Impact/system condensed is reserved for the homepage game title; Courier New/system monospace for short labels. No remote font requests. Display headings use tight tracking, bodies use 1.75 line height. Supporting text is at least 10px, except nonessential narrow-screen artwork captions at 9px.

Desktop shell: 100px header, 242px rail, fluid content padding. Breakpoints 1200/900/760/360 plus ultrawide adjustments. Mobile controls and primary links have at least 44px hit areas. Secondary footer links are spaced and have 32px hit areas.

Primary actions have a clipped corner, not pill shapes. Selection uses fill plus arrow plus aria-current. Transform/opacity and short color transitions only. Reduced-motion disables transitions and smooth scrolling. No autoplay sound or video.
