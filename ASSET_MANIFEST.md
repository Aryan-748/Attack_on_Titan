# Asset manifest
All assets used in the public repo are created for the project or explicitly open-license. No downloaded anime character art, manga pages, clips or audio. The uploaded reference video is analyzed locally and excluded from the repository and website.

| Asset | Creator/source | Rights and status | Use |
|---|---|---|---|
| public/backgrounds/wall.webp | OpenAI image generation for this project, no character artwork | Original generated environment; no external source image | Walled city backdrop |
| public/backgrounds/ocean.webp | OpenAI image generation for this project | Original generated environment | Coast and ocean |
| public/backgrounds/paths.webp | OpenAI image generation for this project | Original generated dimensional environment | Paths finale |
| public/mark.svg | Original geometric wing-like insignia created for this project | Original project mark; no official logo file | Archive identity |
| Neutral scale SVG, map SVG, graph | Original code-generated diagrams | Quantitative/schematic placeholders; no character illustration | Measurement, location, connections |
| Anton, Barlow Condensed, IBM Plex Mono | Google Fonts via Fontsource npm packages | SIL Open Font License 1.1 per package license files | Typography |
| Ambient oscillator sound | Original Web Audio synthesis | Generated procedural tones; no copied composition | Opt-in introduction ambience |

All Attack on Titan character and Titan artwork: permission unresolved. Do not commit or serve without explicit redistribution rights. Provide the source URL, author, terms, attribution and affected files before replacing placeholders. Official sources are linked, not copied.

## Immersive upgrade
| Asset | Source | Rights/status |
|---|---|---|
| public/backgrounds/gate.webp | Original generated empty fortified-city entrance (ImageGen) | Project environment, no official franchise image |
| public/backgrounds/basement.webp | Original generated timber/stone study (ImageGen) | Project environment, no official character/photograph |
| CSS gate, door, key, archive book and measurement bars | Project code | Original interface elements |
| cleared-assets.json | Empty registry awaiting permission | No official character artwork, no Titan GLB/glTF meshes installed |

### Exact asset intake requirements
- Anime stills or production character sheets for each life stage, including outfit/stage match; ideally transparent 1000–1600 px WebP/PNG or full-frame 16:9 still; no ripped episodes, screenshots, scans or scraped fandom art without permission.
- Nine named meshes (Cart/Pieck 4m, Jaw/Porco 5m, Founding/Frieda 13m, Female/Annie 14m, Attack/Eren 15m, Armored/Reiner 15m, War Hammer/Lara 15m, Beast/Zeke 17m, Colossal/Bertholdt 60m). Prefer self-contained GLB, upright Y axis, feet on ground, correct anatomy, 20k–80k triangles, 1K/2K textures, ideally under 5 MB per file and optional idle clip. Provide separate Ymir Fritz and Eren skeletal Founder models; their overall real-world size must remain unspecified.
- For each file provide creator, source URL, license URL and explicit authorization covering public redistribution of the copyrighted character design, including derivatives/hosting where applicable. Free download or a CC label alone may not establish the creator's right to license franchise intellectual property.
- Put approved assets in public/assets-cleared/. Add a registry entry (character slug then stage slug; Titan name slug; Founder form slug) with src, credit, source, license, permission. The validator checks local existence and metadata; humans must verify actual rights. Never add unauthorized assets. Credit shown beside character image; model credits must accompany each published model. Test GLB import and geometry bounds on hardware before marking an exhibit complete.
- Potential **not cleared** candidates: [Colossal Titan, Sidaivan, CC BY listing](https://sketchfab.com/3d-models/colossal-titan-e031a57fd4bf411f8e893361676b4544); [Attack Titan, pickacode17, CC BY listing](https://sketchfab.com/3d-models/attack-on-titan-ba6ae277fcbb4352af37947c56250ee8); [Porco Jaw Titan, HiGuys920, CC BY listing](https://sketchfab.com/3d-models/aot-4-porco-galliard-jaw-titan-3d-model-38ba8a362dfb44c4bf402adee9188bcd). Confirm source provenance, permission, mesh quality and GLB export directly with creators before use. Reject extracted game models (example: Falah3D explicitly says its Colossal model was extracted).
- Anime/source references: [Official anime](https://shingeki.tv/), [publisher](https://kodansha.us/series/attack-on-titan/), [licensing FAQ](https://licensing.kodansha.com/faq/) and [licensing inquiry](https://licensing.kodansha.com/contact/). Kodansha distinguishes animation and manga rights; the business inquiry page is not a free license. No verified free public-use official asset package was found. Do not pay for licensing or tools.
- Representative measurements cross-checked with [secondary height comparison](https://www.attackontitan.nl/en/titans/). Exact printed guidebook pages still need checking. Unknown giant Founder sizes not fabricated.

The original generation credits cover environments only. fal and to3D are not used to manufacture unauthorized character likenesses; use only cleared input material. Runway is unnecessary for live reversible DOM animations. Figma/Mobbin not required for in-place code changes; no proprietary interface copied.
- Additional potential giant-form candidates (not cleared): [Eren Founding Titan F.V., HiGuys920](https://sketchfab.com/3d-models/aot-4-eren-founding-titan-fv-3d-model-af2213be24e04460ba155ca0c65c4ad1) is listed CC BY but explicitly references MAPPA rights and exceeds recommended mesh budget; [Eren Founding Titan, self-study](https://sketchfab.com/3d-models/eren-founding-titan-78ea8238926145bc8af89d82aca49e8a) also lists CC BY and needs provenance/optimization. Neither is installed.

## Manga redesign intake
- `manga`: chapter ID → ordered array of page images. Each entry uses the existing src, credit, source, license and permission schema. Only approved files under public/assets-cleared/ may be included; chapters must exist in media.json. Page controls render only registered assets.
- `titanIllustrations`: Titan slug → one approved image with the same credit and rights metadata. Shown in the selected Titan's inspection record.
- User reference AnyFlip Volume 1 listing is not cleared for redistribution. Official publisher collection is linked from the reading room, not downloaded. Only use manga pages and authentic illustrations for which public hosting rights can be confirmed.
- New sound effects are short, synthesized Web Audio noise; no music or extracted audio.
- Existing generated environments are retained. Three.js toon path uses a project-created gradient texture; no real model has yet been rendered with it.
