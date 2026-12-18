# Attack_on_Titan
Cinematic and interactive Attack on Titan encyclopedia

## The Paths Archive
Unofficial fan project. Run npm ci and npm run dev on Node 22+. Build with npm run build. Serve dist at the domain root with SPA fallback to index.html. No keys, database or account required.

## Features
Reversible eight-scene GSAP/Canvas introduction, proportional Nine-Titan exhibition, character dossiers, Titan inheritance, world map, timelines, anime and manga index, lore and factions, global search, comparison, relationship network, quiz, bookmarks, season spoiler control and local progress.

```bash
npm ci
npm run typecheck
node scripts/validate-content.mjs
npm run dev
npm run build
```

See PROJECT_STATE.md, TASKS.md, ARCHITECTURE.md, STORYBOARD.md, ASSET_MANIFEST.md, CONTENT_INVENTORY.md and TEST_REPORT.md for continuity. Artwork pending permission is clearly identified; no licensed anime assets were assumed. This project uses no paid service or runtime API.

## Live release
https://the-paths-archive.vercel.app/ — public Vercel Hobby deployment. Source delivery succeeded after the Git-based Vercel import returned a Git metadata error. For automatic updates, connect Aryan-748/Attack_on_Titan under Vercel Project Settings → Git.

## Immersive routes
- / — animated featured gate entrance; /intro — original reversible prologue.
- /archive — six-room archive; /basement — interactive key and artifacts.
- /characters/:slug — spoiler-filtered life stages and dossier.
- /titans/scale — WebGL chamber (lazy loaded) and accessible height measurements. /titans/founders — enormous forms exhibit, dimensions intentionally unspecified.
- /paths — relationship and inheritance portal.
Run npm run typecheck, npm run build, node scripts/validate-content.mjs and node tests/model-scale.mjs (Node 22.18+ with type stripping). See PROJECT_STATE.md, TASKS.md, ASSET_MANIFEST.md and TEST_REPORT.md. Actual official character art and accurate Titan models require rights clearance before adding to cleared-assets.json.
