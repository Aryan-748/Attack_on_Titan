# Project state · 18 December 2026

Implemented first functional release of The Paths Archive. TypeScript/Vite app with original generated environments, GSAP ScrollTrigger, Canvas atmosphere, structured canon records and browser-local preferences.

## Milestones
- Reference analyzed (293 frames, 9.77 s); storyboard committed.
- Eight-stop reversible environmental introduction and skip button; spoiler filtering removes the Rumbling scene.
- Nine-Titan scale and animated inspection with neutral diagrams; three environmental artworks.
- 43 character records, nine Titan records, 104 anime/OVA/special/alternate-format entries, 139 manga chapter entries, 12 locations, 13 timeline events, 21 lore concepts, 7 factions.
- Global fuzzy search, character filters, compare, relationship and inheritance explorer, map pan/zoom, timeline filter, quiz, bookmark/recent history, watch progress, spoiler selector.
- Build and TypeScript validation pass. Browser-tested interaction paths recorded in TEST_REPORT.md.
- Production hosting uses Vercel Hobby when available. Repository remains Aryan-748/Attack_on_Titan main.

## Current limitations and next steps
1. Licensed anime character/Titan artwork has not been supplied or confirmed. The neutral diagrams and initials are openly marked as placeholders. Atmospheric art is original. Complete the authentic Eren eye/reveal and transformation compositing only after cleared assets become available.
2. Canon records represent a substantial initial inventory but are not exhaustive. Secondary-source heights should be checked against official guidebook editions. Unknown gigantic Founder dimensions remain unspecified. Add additional supporting characters, precise episode references and full theme and voice cast indexes. The simplified schematic map is not to scale.
3. Expand biographies, per-season character appearances, manga-specific distinctions, inheritance sequences with unknown holders, and richer lore. Season selector is content-level protection, not security; client data remains bundled and gradual arc spoilers may require finer tagging.
4. Continue device and accessibility QA. 360-degree models and actual skeletal/character rigs are deferred because no licensed rigged models were verified. No paid services enabled.

## Verified production release
- Public URL: https://the-paths-archive.vercel.app/
- Production code commit: d4909d9a951db89cb6d02fde440f3a4419fe7fca
- Vercel deployment: dpl_2aDkPB1ihqhK1z7YRQYmaTegsauy (READY).
- Hosted on verified Hobby plan. A Git-based build returned git_info_fail; a source-file deployment using Vercel's upload and deployment APIs succeeded. Source is committed to the existing public GitHub repository. Connect the repository in Vercel Project Settings → Git for automatic redeployment. Until then use source-file deployments or link through the Vercel dashboard.

## Immersive upgrade milestone (18 December 2026)
- Preserved Vite/TypeScript SPA and original routes/inventory. Rollback checkpoint branch: checkpoint/before-immersive-upgrade-20261218 (2d265645e44033f2da6b42d082e3fbcc137b1b1a).
- Lenis+GSAP single scroll clock, guarded nested pan/scroll surfaces; gated prologue remains at /intro; homepage becomes animated hinged entrance with skip links.
- Six contextual room cards, Paths landing, updated map/graph theming, archive stamp; original search/bookmarks/lore/map/timeline/media/comparison/factions/quiz settings preserved.
- 43 character dossier pages have filtered stage selection. Twenty major characters receive handcrafted stage-specific details, remaining records use initial/later archive record entries. Artwork registry is intentionally empty pending rights; environment paintings and outfit details replace initials.
- Three.js lazy loaded camera chamber, shared calibrated ground plane, rotation, zoom, focus and reset, dimming, GLTFLoader with bounds scaling, asset error handling, 2D measurement-bar alternative. No real Titan mesh is installed; no WebGL render verification in the available browser. Founder separate text exhibit; no false gigantic measurements.
- Basement interactive key, lock, door, interior environment and six inspectable artifacts, book close/reopen and page navigation, references, Season 3 sealing. The actual family photograph is absent pending authorization; artifact UI explains it without reproducing it.
- User-authorized free-service-only development. New original environment assets compressed to ~203 KB total. Vercel Hobby existing project remains target. No paid plugin generation.
- Pending: obtain confirmed artwork and models, verify all stage references against primary material, improve secondary-character timeline detail, run hardware WebGL tests, complete per-device performance and accessibility checks. See ASSET_MANIFEST.md.

### First immersive production verification
- Commit 0891337bd55ce420cfe39779d730863efae39e38 and deployment dpl_HE4BozPQKN8ufaSEgiU2xpnCnumK reached READY at the existing https://the-paths-archive.vercel.app/ alias. Follow-up stability and model normalization tests are recorded separately.
- GLTFLoader parses a synthetic GLB in the non-rendered geometry unit test, with true model scaling and ground alignment checked mathematically. No real character GLB or official anime portrait has been included.

### Current production
- Verified production source commit: 9c9019b9f284615f6ef0ead615a64c3cd6c13196.
- Vercel: dpl_5fmLcC8hbSqauT68wMkjwoHzSAbQ, READY, production alias https://the-paths-archive.vercel.app/. Final public browser check: select Attack Titan measurement and immediately close succeeded.
- Deployment keeps existing Hobby project. No paid generation, subscription, or marketplace purchase performed. Git integration is not connected for automatic deployment; direct Vercel source-file deployments work. To enable CI, connect Aryan-748/Attack_on_Titan in existing Vercel project Settings → Git (optional; not required to view the site).

## Manga × anime feature branch (first increment, 18 December 2026)
The approved 12 decisions are in MANGA_REDESIGN.md. Retained original route architecture, eight-scene prologue, entrance, six rooms and content count. Added initial noir/crimson styling, manga chapter reader/navigation, condensed secondary character stage divisions, basement drawer and manga reading zone, opt-in non-musical effects, and preliminary toon/illustration intake. Full official manga hosting and genuine Titan illustration/mesh presentation remain dependent on cleared assets. This increment is separate from current production.
