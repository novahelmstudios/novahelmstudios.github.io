# Implemented Cyberpunk menu design system

Tokens in `app/globals.css`:

| Role | Value |
| --- | --- |
| Canvas | #0B0B13 |
| Panel | #1A101A |
| Primary text | #F3DFE6 |
| Secondary text | #C89CA9 |
| Menu / frame red | #FF6068 |
| Selection / focus cyan | #69EDF2 |
| Branding / status yellow | #FCEE0A |
| Decorative divider | #6C293A |

Rajdhani Latin 500/600/700 is hosted locally from @fontsource/rajdhani using next/font/local preloading. Play Latin 400 supplies longer reading text. Both licenses are SIL OFL and notices are distributed under public/fonts/. Inter, Impact headings and Courier-style HUD copy are no longer used. Typography uses normal tracking, uppercase menu headings, and normal-case reading text.

Menu links: red at rest; cyan border and text with a clipped corner for active/hover/focus. Selected ordinal is a small framed index. Actions use cyan or red outline panels. NovaHelm's actual SVG logo is recoloured yellow through CSS. Official game title artwork is retained.

Desktop: 142px header, 338px rail; responsive adjustments at 1200/1000/760/360px and ultrawide sizes. Mobile disclosure retains real page links, Escape handling and focus restoration. Controls have >=44px hit height. Small supporting labels are 11–14px; body reading is 15–18px.

Static gradient/line patterns and low-opacity scanlines provide the menu atmosphere. They do not animate. Reduced-motion disables transitions and smooth scrolling. No custom cursor, chromatic flicker, autoplay sound or loading sequence.
