# Remotion Resource Catalog

Research date: 2026-12-23. Counts change quickly; verify before importing.

## Recommended stack

1. Official Remotion packages for transitions, captions, media, shapes, paths, noise, motion blur, layout, fonts, and Whisper.cpp.
2. RemotionUI as the main source of education/social scenes.
3. Remocn as the large variation catalog.
4. Remotion Bits for selected primitives after license-file verification.
5. snapcn for software/product demos.
6. Onda as an optional consistent motion design system trial.

Do not vendor hundreds of components at once. Curate 12–20, render stills/contact sheets, then lock them into the studio library.

## Official Remotion

- Resources: https://www.remotion.dev/docs/resources
- API: https://www.remotion.dev/docs/api
- Elements: https://www.remotion.dev/docs/elements/using
- License FAQ: https://www.remotion.dev/docs/license/faq

Relevant templates: Hello World, Blank, TikTok captions, Audiogram, Music Visualization, Code Hike, Prompt to Video, 3D, Stills, Element Library.

Priority packages: `@remotion/transitions`, `@remotion/captions`, `@remotion/media`, `@remotion/media-utils`, `@remotion/shapes`, `@remotion/paths`, `@remotion/noise`, `@remotion/motion-blur`, `@remotion/layout-utils`, `@remotion/google-fonts`, `@remotion/install-whisper-cpp`.

Remotion itself uses the Remotion License: free for individuals, teams/organizations up to 3 people, nonprofits, and evaluation; larger use needs a Company License. Package licenses differ.

## RemotionUI — main scene source

- Repo: https://github.com/riaz37/remotion-ui
- Install: https://remotionui.com/docs/installation
- Components: https://remotionui.com/docs/components/browse
- License observed: MIT.
- Roughly 206–219 components across primitives, scenes, data/media, compositions, transitions, paths/shapes, maps/device, shaders, and 3D.
- Source is copied into the project.

```bash
npx remotion-ui@latest init --existing
npx remotion-ui@latest add social-clip
```

Priority: `social-clip`, `caption-scene`, `caption-highlight`, `karaoke-captions`, `word-pop-captions`, `lower-third`, `title-card`, `auto-fit-title`, `end-card`, `animated-bar-chart`, `bar-chart-race`, `code-reveal`, `org-chart-build`, `news-ticker-bar`, `logo-wall`, `split-text-chars`, `aurora-bg`.

Risks: small maintainer, fast-changing catalog, copied source does not auto-update, CLI telemetry is on by default according to docs and can be disabled with `REMOTION_UI_TELEMETRY=0` or `DO_NOT_TRACK=1`.

## Remocn — large variation catalog

- Repo: https://github.com/Remocn/remocn
- License observed: MIT.
- Roughly 932–940 catalog items including motion components, UI primitives, icons, transitions, backgrounds, shaders, captions, and templates.
- Source copied through shadcn CLI; agent skill/plugin/MCP available.

```bash
npx shadcn@latest add @remocn/blur-reveal
npx skills add Remocn/remocn
```

Priority examples: `blur-reveal`, `infinite-marquee`, `card-fan`, `sheet-formula`, `band-open`, `depth-headline`, `zoom-blur`.

Risks: visual inconsistency if mixed without design tokens; hidden shader/font/asset dependencies; every component needs render QC.

## Onda — consistent motion system trial

- Repo: https://github.com/degueba/onda
- Catalog: https://remotion.onda.video/components
- License observed: MIT for code; Onda name/logo excluded.
- 70 components + 18 transitions, Zod schemas, deterministic frame-driven motion.

```bash
npx ondajs add fade-in
npx ondajs add title-card
npx ondajs add code-block
```

Priority: `blur-reveal`, `word-stagger`, `typewriter`, `title-card`, `terminal`, `code-block`, `browser-frame`, `dynamic-grid`, `bar-chart`, `captions`, `count-up`.

Risks: small community, default fonts need license/availability checks, React 19 requirement.

## Remotion Bits — selected primitives

- Repo: https://github.com/av/remotion-bits
- Docs: https://remotion-bits.dev/docs/getting-started/
- README states MIT, but GitHub API did not return an SPDX license; verify the license file before vendoring.
- Roughly 66 items; npm package or copied source.

```bash
npm install remotion-bits
npx jsrepo add --registry https://unpkg.com/remotion-bits/registry.json animated-text
```

Priority: `AnimatedText`, `AnimatedCounter`, `TypeWriter`, `CodeBlock`, `StaggeredMotion`, `GradientTransition`, `ParticleSystem`, `ScrollingColumns`.

## snapcn — software demos

- Site: https://snapcn.dev/
- Focus: AI chat, terminal, device frames, screen recording, captions, logo sting.
- Free MIT items and paid Pro tier; verify each item.

```bash
npx shadcn@latest add @snapcn/text-reveal
```

Priority: `text-reveal`, `karaoke-captions`, `phone-frame`, `laptop-frame`, `terminal-simulator`, `answer-stream`, `hero-launch`.

## Other template banks

Official resources also list SwiftClip, RenderComp Free, cliphou.se, React Video Editor templates, Lexington Motion, and Quote Shorts. Use as idea banks or occasional scene donors, not core dependencies, until license/dependency/render quality are verified.

## First curation batch

1. RemotionUI `social-clip`
2. RemotionUI `caption-scene`
3. RemotionUI `caption-highlight`
4. RemotionUI `karaoke-captions`
5. RemotionUI `lower-third`
6. RemotionUI `title-card`
7. RemotionUI `auto-fit-title`
8. RemotionUI `end-card`
9. RemotionUI `animated-bar-chart`
10. RemotionUI `bar-chart-race`
11. RemotionUI `code-reveal`
12. RemotionUI `org-chart-build`
13. Remocn `blur-reveal`
14. Remocn `card-fan`
15. Remocn `sheet-formula`
16. Remocn `infinite-marquee`
17. Remotion Bits `animated-text`
18. Remotion Bits `staggered-motion`
19. Remotion Bits `animated-counter`
20. Remotion Bits `gradient-transition`

## Risks and unknowns

- Compatibility with the current `content-studio` configuration is not yet proven for community registries.
- Tailwind/shadcn aliases may be required by some copied components.
- GitHub Actions render time is unknown for shader/blur/particle/3D components.
- Indonesian long-text and 9:16 safe-area quality must be tested.
- Code license does not automatically cover fonts, photos, music, SFX, logos, or paid templates.
- Avoid `Math.random()` and `Date` in render code; use deterministic frame/seed logic.
