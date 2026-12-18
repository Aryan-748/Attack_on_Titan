# Test report · 18 December 2026
## Executed
- Vite production build passed. Static entry generation created 89 routes.
- TypeScript strict no-emit check passed.
- Data validation passed with the inventory counts recorded in CONTENT_INVENTORY.md.
- Actual connected Chromium/Playwright browser preview at desktop: opening page, scroll chapter jump to Freedom and return to The Walls; inspected rendered screenshots.
- Titan exhibition measured rendered SVG heights after fix: Colossal 398 px, 15 m forms 99.5 px (4:1); Cart 26.53 px, Jaw 33.16 px, Founding 86.22 px, Female 92.86 px, Beast 112.77 px. Selected Attack Titan dossier opens; Escape closes and focus returns to the selected Titan.
- Global fuzzy search for Mikasa reached her dossier; bookmark changed to Saved and persisted across rerender; Season 1 removed later status/affiliations.
- Map Shiganshina selection rendered the location record and zoomed the scene. Timeline era select showed four beyond-walls events; first disclosure expanded.
- Anime search Trost returned nine matches; checked progress persisted on reload. Manga rendered 139 entries. Inheritance mode showed three known Attack Titan inheritors.
- Compared Colossal vs Jaw; record showed 60 m vs 5 m. Quiz accepted Shiganshina as correct and advanced.
- Visually inspected 390px nested browser viewport: home, archive, scale; selected Cart Titan. Adjusted mobile header and scale sizing after inspection.
- Inspected screenshots and corrected the height SVG constraint, expanding panel timing, overlapping map labels and mobile header.

## Limitations
Local headless Playwright binary unavailable: installed wrapper points to a missing Chromium binary; free Playwright CDN browser installation failed. Included smoke script for a normal Playwright/Chromium installation. Browser UI tests were performed via the connected browser instead. A later local preview navigation was interrupted by browser client policy after major flows had been exercised; no full automated matrix, true touch-device run, reduced-motion emulation, all-link crawl, or Lighthouse FPS audit is claimed. Final changes have passed typecheck/build/content checks. No full regression run was claimed after final content/filter/graph refinements.

## Production verification
Vercel deployment dpl_2aDkPB1ihqhK1z7YRQYmaTegsauy returned READY, with https://the-paths-archive.vercel.app/ as a production alias. Public HTTP fetches returned 200 for the homepage, Titan scale deep link, Eren profile deep link and the wall WebP image. In connected Chromium, the public homepage rendered the original city artwork, chapter jump rendered the Paths artwork, archive entry led to the scale, and Attack Titan selection opened its full dossier. Captured and inspected production screenshots. The browser console showed extension metadata errors, with no site-origin error surfaced in the checked output. Source code was unchanged from the reviewed production commit.

## Immersive upgrade tests
- TypeScript strict check and Vite production build passed with 93 generated deep links. Dynamic Three.js chunk (~171 KB gzipped) is loaded only on user entry; initial JS ~109 KB gzipped. Build reports a large lazy chunk warning, retained for on-demand 3D.
- Connected desktop Chromium preview: visually verified aligned door leaves on original gate backdrop, clicked gate, confirmed six-room archive; key unlock opened basement; opened journal, verified second page “The Restorationists” and reversible document/door close. During testing early clicks on moving elements were occasionally missed; changed panel/button motion to be stable while opening.
- Eren had 8 stages with All Seasons, selection changed to Ocean discovery; Season 1 showed 5 stages and removed late-stage titles. 
- Verified 2D 60m/15m ratio = 398/99.5 = 4 exactly, all nine bars, Attack Titan details opened and closed. Browser WebGL unavailable and chamber displayed an explicit fallback; no actual GLB was uploaded and real 3D render not verified.
- Prologue Lenis chapter navigation Walls → Eye → Walls succeeded; Paths landing loads personal, inheritance and lore links.
- Browser automation captured extension-origin errors; no application runtime exception identified in exercised flows. Local Chromium wrapper points to missing executable, so the rewritten tests/smoke.py is supplied but cannot be executed here. No claim of a complete automated mobile, reduced motion, WebGL hardware, regression or FPS audit.

### Production and follow-up validation
- Production deployment dpl_HE4BozPQKN8ufaSEgiU2xpnCnumK, code commit 0891337bd55ce420cfe39779d730863efae39e38, READY with existing public alias. Vercel HTTP status 200 verified for /, /basement/, /characters/eren-yeager/, /titans/scale/ and gate.webp.
- Live browser: gate click led to six room cards; Military Map Room selected Shiganshina; opened basement, page turn immediately showed 2 / 2 and “The Restorationists”; closed document and basement; Eren had eight stages, Ocean discovery selection, five with Season 1; all nine measurements visible and Attack Titan dossier opened/closed. Local preview search and bookmark persisted. A preview browser navigation restriction interrupted a broader rerun. Current production remained accessible.
- Follow-up: stabilized close interaction by immediately positioning the selected 2D dossier, fading without layout-height animation, and restoring prior position on close. Stage context backgrounds now vary with the stage.
- Executed node tests/model-scale.mjs: actual GLTFLoader parsed a synthetic GLB test triangle, then normalized it to 15m on the common ground plane; transformed mesh scaled to 60m with exact base and center, invalid empty model rejected. This verifies the geometry processing logic without claiming a genuine Titan asset or hardware WebGL render.

### Final follow-up release
- dpl_5fmLcC8hbSqauT68wMkjwoHzSAbQ READY, code 9c9019b9f284615f6ef0ead615a64c3cd6c13196. Reloaded public alias in Chromium and opened/closed Attack Titan detail immediately; panel closed successfully. Final build, typecheck, inventory and synthetic GLB tests passed. Model render and licensed imagery remain unverified/unavailable.

## Manga × anime feature increment
- Local Node 24 / Vite: TypeScript check, approved-asset schema check (0 authorized files installed), 93 static entries and production build passed.
- Content inventory unchanged: 43 characters, Nine Titans, 104 anime entries, 139 manga chapter entries, 12 locations, 13 timeline events, 21 lore terms, 7 factions.
- Synthetic GLB geometry/parser regression passed. Toon conversion of actual Titan models remains unverified because no authorized models are available.
- Chromium 158 headless: all 14 groups of tests/smoke.py passed after the last UI changes, including gate and six rooms, forward/reverse prologue, true height ratio, close, search/bookmarks, spoilers, evolution, correct drawer and artifact interaction, map, timeline, media progress, manga chapter navigation/deep link, comparisons and quiz, route rendering, 390 px touch/reduced-motion, and no runtime errors or missing local resources.
- Additional targeted desktop/mobile screenshots validated archive, manga and unlocked basement layouts; corrected mobile map artifact class collision, moved reading room above the chapter list, checked shared sound toggle state. Sound output was not listened to in the headless environment.
- Build emits the existing Three.js chunk-size warning (lazy chunk ~675 KB uncompressed). No official art, chapter pages, or character models embedded; full authorized-asset rendering will need its own tests.
