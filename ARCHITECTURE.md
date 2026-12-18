# Architecture
Vite compiles vanilla TypeScript modules into static assets. No API secrets, accounts, database, or serverless compute. The root router uses History API, real anchor links, direct-entry copies for all 89 paths, and a static fallback. The UI renders escaped structured JSON, with text search using Fuse. Each content entry contains season visibility and a reference. Season selection and watch/reading progress, bookmarks and recent records are scoped to browser localStorage.

## Motion system
GSAP ScrollTrigger maps 0–1 native scroll progress to a continuous scene index within a 900vh pinned range. Scales, position, text opacity, optical aperture, branching light, particles, gold energy and environmental crossfades derive their state from progress and therefore reverse while scrolling upward. CSS handles small pointers and diagram parallax. Panel transitions use power3.out at 0.6s, close at 0.34s; map zoom uses a 0.55s custom ease. Reduced motion skips pinned travel, uses instant panels, and suppresses ambient animation. Canvas is limited to roughly 30 draws/s on the foreground. Web Audio creates an optional muted-by-default original oscillator drone; no soundtrack is copied.

## Media
Original WebP landscapes total less than 700 KiB. Fonts are bundled locally. No external runtime image requests. Import cleared transparent artwork as separate layers once available; keep original images undistorted and manifest permissions individually. All diagrams are neutral measurement aids and do not represent actual character art.

## Build
npm ci; npm run typecheck; node scripts/validate-content.mjs; npm run build. Serve dist with SPA fallback. Vercel Hobby preferred; no paid infrastructure. Each deploy is a static application.

## Manga redesign increment
`manga.ts` renders registers of authorized page images by known chapter ID (via cleared-assets.json), plus a chapter record/publisher path where no approved pages are present. The existing media-index search, filter and progress remain independent. `sound.ts` hosts one shared opt-in, non-musical procedural ambience/effects system; it suspends while the document is hidden. Grouped timeline records preserve detail below the main tabs. The basement desk drawer and manga zone are separate, with chapter access filtered by the same spoiler setting. The model chamber remains lazy-loaded and supports manga-style lighting/materials when actual approved models arrive.
