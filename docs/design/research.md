# Research — 13 December 2026

> Current direction: the user selected the actual Cyberpunk 2077 in-game menu. See [implemented direction](creative-direction.md) and `revision-evidence/cyberpunk-game-menu.jpg`. Earlier alternatives below remain historical research.

## Method and evidence

Opened the actual pages below using web extraction, not just search snippets. Browser visual review: official Stillness Below itch.io page, Cyberpunk website, Remedy landing view, Supergiant and rose-engine. Saved reference screenshots: `../screenshots/reference-supergiant-desktop.jpg` and `../screenshots/reference-rose-engine-desktop.jpg`. These names describe the intended capture; the research browser kept its default ~723px viewport, so they are not desktop breakpoint evidence. The baseline and redesign screenshots use explicit dimensions.

Browser observations are limited: Remedy's first frame stayed black; Supergiant images had not loaded in its capture. Do not mistake those frames for a complete performance audit. Mobile behavior of every external studio was not interactively tested. Structural observations below come from the actual document; accessibility and density concerns are design judgments, not WCAG certifications. Research sources are external copyrighted work; none of their artwork is included in the product.

## Studio references

| Reference | Observed strength / useful pattern | Weakness or risk for this project | Adaptation |
| --- | --- | --- | --- |
| [CD Projekt RED](https://www.cdprojektred.com/en) | Studio/team identity stays separate from RPG products; clear Games and About pathways | Recruiting and corporate layers dominate a small studio's needs | Lead with a plain studio introduction, keep game identity distinct |
| [Remedy](https://www.remedygames.com/) | Games, proprietary technology, and news establish creative/technical credibility | Cinematic first frame can communicate little while media loads; large catalog navigation | Artwork plus immediate readable HTML, no intro gate |
| [Frictional](https://frictionalgames.com/) | Long-form genuine posts with dates/categories; clear current wishlist action | Dense blog feed competes with flagship hierarchy | Typed dated updates when source material exists; one current game |
| [Supergiant](https://www.supergiantgames.com/) | Explicit independent identity, per-game platform/action details, real news | Many equal-weight nav entries and products | Concise studio copy; only verified platforms; prioritize flagship |
| [Bloober Team](https://www.blooberteam.com/) | Strong art/title pairing with a clear product action | A long product parade is unnecessary for one flagship | Large game art surface with one action, no fictional catalog |
| [Supermassive](https://www.supermassivegames.com/) | Storytelling statement and direct Games CTA | Multiple hero statements and corporate claims rely on established history | Single clear statement; no borrowed awards or history |
| [Housemarque](https://housemarque.com/) | Dated updates and trailer-oriented presentation | Video/fullsize content can increase page weight | Keep media deliberate and defer future videos until clicked |
| [Kojima Productions](https://www.kojimaproductions.jp/) | Separate desktop/mobile cover assets; company identity and editorial news | Age gate/newsletter/legal barriers complicate immediate entry | Responsive crops, no unsolicited entry gate |
| [Ninja Theory](https://www.ninjatheory.com/) | Focused About/Careers/Games hierarchy and visible skip link | Dense legal footer and image-led first impression | Semantic landmarks and skip link; use only relevant public facts |
| [Embark](https://www.embark-studios.com/) | Projects have substantive descriptions; technical posts and community links | Extensive cross-game news scroll and third-party links | Concrete descriptions, central URL data, short scope |
| [Larian](https://larian.com/) | Store, support, and press are distinct; press kit easy to locate | Merch and many products add layers | Direct press utility; no pretend downloadable package |
| [Playdead](https://playdead.com/) | Very small hierarchy, plain studio identity and support | Newsletter form introduces data handling and sparse discovery | Restrained navigation; no tracking/form service needed |
| [Wrong Organ](https://www.wrongorgan.com/) | Direct indie identity, striking flagship images, store actions and contact | Long narrative descriptions can disclose too much | Brief public-safe synopsis, real contact address |
| [rose-engine](https://rose-engine.org/) | Extremely focused menu; separate studio and SIGNALIS press kits | Pale gray links and broad spacing are potential contrast/readability risks; minimal explanatory copy | Menu as identity; stronger contrast; immediate studio context |

## Game-menu references

[Cyberpunk official site](https://www.cyberpunk.net/us/en/), [Adam Blumert's production breakdown](https://adamblumert.pl/work/cp2077) and [Interface In Game](https://interfaceingame.com/games/cyberpunk-2077/) informed the angular selection/short label hierarchy. Blumert explicitly describes platform optimization as part of UI/motion work. The Interface In Game Cyberpunk page returned verification protection; we did not bypass it. Adopt angular selection and constrained accent use, not the copyrighted yellow/red palette, logos, exact menus, or constant glitches.

Actual interface galleries opened successfully: [Control](https://interfaceingame.com/games/control/), [Returnal](https://interfaceingame.com/games/returnal/), [Death Stranding](https://interfaceingame.com/games/death-stranding/), [Destiny 2](https://interfaceingame.com/games/destiny-2/), [Deus Ex: Mankind Divided](https://interfaceingame.com/games/deus-ex-mankind-divided/), [Titanfall 2](https://interfaceingame.com/games/titanfall-2/), [The Division 2](https://interfaceingame.com/games/tom-clancys-the-division-2/), [Detroit: Become Human](https://interfaceingame.com/games/detroit-become-human/). Gallery document structures exposed menu, inventory, overlay, map, and settings categories. This established which screens to compare, but not every individual image was visually reviewed.

Design synthesis: Control suggests forceful editorial hierarchy; Returnal separates technical support information from the world; Death Stranding demonstrates organized labels but warns against density; Destiny/Deus Ex show why selection needs shape and contrast; Titanfall/Division suggest stable action positions; Detroit suggests restrained clarity. These are creative interpretations rather than copied specifications.

[Alien: Isolation](https://interfaceingame.com/games/alien-isolation/), [Dead Space](https://interfaceingame.com/games/dead-space/) and [SOMA](https://interfaceingame.com/games/soma/) URLs failed to load in the research tool. Their requested research remains incomplete: atmosphere is treated as a creative brief input, not claimed as a verified interactive audit of those games. A further attempt to open the production breakdown in the browser timed out at the approval service; its web-readable document was available.

## Modern web references

Opened [Siteinspire](https://www.siteinspire.com/) and [CSS Design Awards](https://www.cssdesignawards.com/) actual directories. Their typographic/minimal/grid categories reinforced large editorial type and intentional whitespace. [Awwwards game collection](https://www.awwwards.com/websites/games/) and [Godly](https://godly.website/) were inaccessible in the tool. Game UI Database was robots-blocked. Do not claim those resources were successfully reviewed. Behance was a supplied starting point, but no successful full project review is recorded.

## Direction comparison and decision

1. Tactical cyberpunk: memorable but too dense and derivative for a small general studio.
2. Industrial cinematic: readable and maintainable, but too dependent on currently missing flagship media.
3. Hybrid menu: selected. Persistent numbered real-link rail, strong typography, one mint accent, editorial secondary pages, original abstract scene, and simple mobile disclosure.

Avoid duplicated hover-only actions, fake technical statistics, autoplay, compulsory loading, unreadable HUD copy, and invented game imagery. Keep core content visible in HTML. Public reference verification found no Steam URL or approved gameplay gallery; use the actual [itch.io page](https://novahelmstudios.itch.io/stillness-below), whose published mechanics are explicitly labelled planned.
