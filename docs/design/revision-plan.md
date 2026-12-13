> Superseded: the user rejected this proposal and explicitly selected the Cyberpunk 2077 in-game menu. See [implemented direction](creative-direction.md) and [current tokens](design-system.md).

# NovaHelm revision — research and implementation plan

Status: proposed replacement for the first design direction. The user rejected the current visual treatment as too AI-like. Location branding has been removed from the implemented interface; the palette/type/layout changes below are a plan, not an applied redesign.

## What failed in the current design

The problem is the combination, not just one colour. The mint active tile, green-tinted charcoal, oversized sentence-case Inter slogan, extreme negative tracking, tiny monospace captions, repeated diagonal arrows, and a geometric corridor create a familiar generated tech-site composition. Decorative labels occupy space that should belong to the studio identity and game. Passing Lighthouse does not validate art direction.

Measured current desktop heading: Inter 500, ~67px, -4.35px tracking. At 390px it is 45px with -2.93px tracking. That compression and the four-line generic claim make the copy feel designed around a template. The game title competes with the studio slogan. The homepage also repeats several equivalent claims about independent worlds and lasting experiences.

## New research and usable evidence

Browser captures were made at 1440×900 and 390×900, with DOM/computed-style observations saved in `revision-evidence/observations.json`. A second pass waited for fonts/media and targeted actual game sections. Initial blank/loading frames are retained as evidence of loading, not used as evidence of a site's finished design. Four references were visually reviewed, plus the current NovaHelm implementation and an actual game-menu screenshot.

| Reference | Specific observation | Apply to NovaHelm | Do not import |
| --- | --- | --- | --- |
| [Control main menu](https://interfaceingame.com/screenshots/control-main-menu/) | Small plain left menu; white rectangular selection; image dominates; brand and expansion labels have separate positions. See `control-menu-settled-1440.jpg`. | Quiet navigation with unmistakable selection; separate studio/game hierarchy; fewer labels. | Exact screen, artwork, logo, or font assets. |
| [Cyberpunk](https://www.cyberpunk.net/us/en/) | Computed display family Refinery-25, body BlenderProBook. Large condensed headings, mostly normal tracking, strong yellow/black identity. Loaded capture includes the consent overlay; underlying artwork and type are visible. | Separate expressive display and readable UI/body families; one consistent geometry. | Its yellow/red identity, proprietary fonts, constant technical labels or layout. |
| [Remedy](https://www.remedygames.com/) | Loaded game section pairs large actual game images with very little interface ornament. Computed body Neue Haas Grotesk Text, 18px desktop / 16px mobile; labels #E8383B. First hero remained black in this environment. See `remedy-detail-1440.jpg`. | Neutral studio shell lets each game supply atmosphere; measured typography hierarchy. | Blank/video-dependent first frame or assumed video performance. |
| [Wrong Organ](https://www.wrongorgan.com/) | Mascot and game images supply identity. Mouthwashing section uses cream text on real scene imagery and a direct red store action. See `wrong-organ-detail-1440.jpg`. | Product-specific imagery and direct game facts, fewer generic slogans. | Large paragraphs, pill buttons, or its mobile overflow observed in our session. |
| [rose-engine](https://rose-engine.org/) | White canvas, compact red mark, minimal vertical menu; no need for a dark HUD to feel like a game studio. Computed Raleway 14px. | Give the real studio mark more authority and reduce decoration. | Pale gray low-contrast navigation or literal imitation. |

The site's use of a typeface does not license its font files for reuse. IBM Plex is explicitly offered under the OFL in [IBM's repository](https://github.com/IBM/plex). Candidate Barlow Condensed and Archivo specimens were obtained from their Fontsource packages; their actual local WOFF2 files were rendered and licenses are included in `specimen-fonts/`. No production font dependency has been changed.

## Colour direction

Three alternatives are rendered in [the actual colour/type study](revision-study.html), with a screenshot at `revision-evidence/colour-type-study.jpg`.

| Option | Palette | Assessment |
| --- | --- | --- |
| A — graphite / ivory / signal red | #101010 canvas, #1B1B19 surface, #EDE9DF text, #AAA69E secondary, #DB6657 signal | Recommended. Neutral studio shell; a restrained connection to the red detail in the existing game logo. No green wash. |
| B — industrial charcoal / yellow | #131513, #232622, #E8E8DD, #A3A79A, #D7BD62 | Strong tactical character, but higher risk of looking derivative of Cyberpunk or another sci-fi interface. |
| C — paper / ink / oxblood | #EDE9DF, #D8D3C8, #171716, #5C5953, #963B30 | Credible editorial alternative; strongest departure from a generic dark site, less close to the original game-menu brief. |

Rules for A: keep the canvas neutral, not green; ivory is the primary UI colour. Use signal red for current selection, small rules, and occasional highlights, not every title or every button. Selected menu uses an ivory label plus a red marker/rule; remove the full mint tile. Primary action can be ivory with graphite text. If a filled red action is required, use #B5382E with ivory text. Do not treat a brighter red text token as a button fill automatically.

Calculated flat-colour contrast: ivory/canvas 15.70:1; secondary/canvas 7.84:1; signal/canvas 5.48:1; ivory/deep-red action 4.85:1. Retest final composited controls over artwork.

## Typography direction

Recommended: **Barlow Condensed 600** for short headings and selected display uses; **IBM Plex Sans 400/600** for navigation and body. Archivo 600 is rendered alongside it as the more editorial alternative. The official studio and game logos remain unchanged; the font specimen is not a replacement game logo.

- Display: 56–76px desktop; 34–44px mobile, based on actual text length. Normal tracking to roughly -0.015em; remove the current -0.065em.
- Main navigation: 18–20px, normal case and readable spacing. Short names such as Games, Studio, Media, Contact.
- Body: 16–18px, line height 1.55–1.7, usually 55–68 characters wide.
- Supporting labels: 12–13px. No 8–10px interface copy used to manufacture a HUD impression.
- Monospace only for genuine dates, file information or small factual identifiers. Ordinary navigation and section headings should not resemble terminal output.
- Host selected Latin WOFF2 weights locally and retain licenses. Do not ship all specimen families to production.

## Composition and content fixes

1. Remove the giant “Independent worlds / Unforgettable experiences” slogan and repeated header/rail claims. Use the actual studio identity and factual one-sentence introduction.
2. Give the existing Stillness Below logo the main product position. Show genre, development status and two clear actions beside it. Do not re-typeset it in Impact.
3. Remove the vector hospital corridor from the public hero. Until approved artwork exists, use a deliberate neutral composition around the official logo. Missing game media should not be filled with fake cinematic artwork.
4. Keep a concise desktop menu inspired by game navigation. Use a stable baseline, one selection marker and restrained separators. Reduce numbers and arrows to the few places where they communicate position or direction.
5. Replace slogan-heavy secondary-page titles such as “A world of intent” with specific page titles. Use real project descriptions and studio information.
6. Keep the studio brand neutral across genres. Game-specific atmosphere belongs to the game page and real game media.
7. Mobile: logo, compact menu, game title and status/action first; no four-line studio slogan consuming most of the screen. Reading order and useful content should remain clear at 320px.

Suggested homepage content hierarchy:

```
NovaHelm Studios logo                         Contact

Games          Stillness Below — official logo
Studio         First-person psychological survival horror
Media          In development
Contact        [Explore game]  [Follow development]

Independent game studio. Current project: Stillness Below.
```

This is a hierarchy guide, not an exact screen to copy. Create the composition using the real logo proportions and available media.

## Applied now

Removed “Built in Pakistan” and its paired rail slogan, shared footer location label, homepage origin emphasis, decorative location banner on Studio, contact-page location tagline, and location wording in the social card. Plain factual location information remains in the Studio/Press descriptions, as requested in the original brief; it is no longer promoted as a design motif. Production build passed; exported HTML and the live preview no longer contain the unwanted tagline or location labels.

## Execution order and acceptance criteria

1. Build a desktop and mobile homepage composition using A and the recommended font pair. Compare it directly with this study and the captured game-menu reference. Check real text, not lorem ipsum.
2. Replace the current shell/CSS system cleanly. Remove obsolete mint tokens, fake corridor use, extreme tracking and repeated override blocks. Keep real URL navigation and the tested static architecture.
3. Apply the chosen hierarchy to Games, Studio, Contact, Media and Press, then rewrite generic headings. Do not spread the horror art direction across every studio page.
4. Inspect rendered 320, 390, 768, 1440 and ultrawide views. Review logo scale, menu alignment, text rhythm, actual image crop, focus/hover, mobile menu, and the amount of decorative UI. Produce before/after screenshots of this revision specifically.
5. Run the existing production/export, keyboard, axe and responsive checks after implementation. Measure performance again after the fonts and final media are installed.

Done means the studio and its game are identifiable before the visitor reads a slogan; no mint/green wash or location branding; legible interface labels; one coherent selection language; official game identity preserved; and visual review alongside functional checks. Scores alone are not an acceptance criterion for the design.
