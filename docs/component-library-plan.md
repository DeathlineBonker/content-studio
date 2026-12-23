# Component Library Plan

Status: planning only. No component is approved for import until its source,
license, dependencies, render cost, and preview QC are recorded.

## Goal

Build a ready-to-use Remotion component library inside this repository,
organized by production category rather than by upstream vendor. Stage 04
should compose scenes from checked components instead of inventing boxes,
cards, captions, and transitions for every video.

## Research sources

- Official Remotion resources and Elements: foundation packages, transitions,
  captions, media, shapes, paths, noise, motion blur, layout, fonts.
- RemotionUI: MIT, source copied into the project; scenes, primitives,
  data/media, compositions, transitions, paths/shapes, maps/device, shaders, 3D.
- Remocn: MIT, large copy-in catalog; typography, transitions, backgrounds,
  shaders, captions, icons, UI primitives, effects, templates.
- Onda: MIT code, consistent motion system, transitions, Zod schemas.
- Remotion Bits: selected text/counter/particle primitives; verify license file
  before vendoring.
- snapcn: free MIT tier for product/software demos; paid Pro items are excluded
  unless James explicitly approves purchase and license scope.

Do not import hundreds of components. Curate a small checked set per category,
render preview stills/contact sheets, then mark each component ready.

## Proposed repository structure

```text
src/library/
  README.md
  registry.ts
  theme/
  motion/
  backgrounds/
  typography/
  captions/
  layouts/
  diagrams/
  data-viz/
  media-frames/
  screen-recording/
  raw-video/
  code-terminal/
  product-demo/
  social-shorts/
  transitions/
  overlays/
  audio-visual/
  maps/
  three-d/
  scenes/
  templates/
  previews/
```

Each component folder contains:

```text
ComponentName.tsx
README.md
preview.tsx
meta.json
```

`meta.json` records source, upstream URL, license, imported date, dependencies,
supported aspect ratios, deterministic-motion status, render-cost class, and QC
status. `_shared/licenses.md` remains the human license ledger.

## Categories and first components

### 1. Theme and design tokens
Colors, typography scale, spacing, radius, shadows, safe areas, caption style,
16:9 and 9:16 tokens. This prevents mixed libraries looking inconsistent.

### 2. Motion primitives
Fade, rise, scale, spring pop, stagger, draw-on, mask reveal, blur reveal,
camera push, parallax, count-up, progress fill, pulse/highlight.

### 3. Backgrounds
Gradient field, aurora, grid, dot matrix, noise, spotlight, vignette,
animated gradient, subtle particles. Heavy shaders are optional and must pass
GitHub Actions render-cost QC.

### 4. Typography
Title card, auto-fit title, split text, word stagger, typewriter, kinetic
headline, lower third, chapter title, end card, quote.

### 5. Captions
Sentence caption, word highlight, karaoke, word pop, social caption,
two-line safe caption, speaker label. Caption text must come from transcript;
components never invent or paraphrase spoken words.

### 6. Layouts
Full-screen focus, split screen, picture-in-picture, side panel, three-step
layout, comparison, before/after, checklist, timeline, roadmap, stack/layers.

### 7. Diagrams and systems
Flowchart nodes/arrows, pipeline, five-stage rack, folder tree, repository,
system architecture, org chart, funnel, cycle, hub-and-spoke, input-process-output.

### 8. Data visualization
Bar chart, line chart, area chart, donut, KPI counter, progress bar, ranking,
bar-chart race, table reveal, metric comparison.

### 9. Media frames
Browser frame, phone frame, laptop frame, camera frame, image card, video card,
logo wall, screenshot zoom, cursor/spotlight annotation.

### 10. Screen recording
Screen-recording player, zoom-to-region, click ripple, cursor path, highlight
box, blur/redaction, chapter marker, side-by-side explanation.

### 11. Raw video editing
Talking-head layout, jump-cut marker, B-roll overlay, lower third, quote pull,
chapter card, vertical crop safe guides, face-safe caption placement.

### 12. Code and terminal
Code reveal, syntax highlight, terminal typing, command output, file tree,
diff view, API request/response, JSON viewer, error/success state.

### 13. Product and AI demo
AI chat stream, prompt input, answer stream, dashboard card, notification,
workflow automation, agent task card, approval card, pricing/feature comparison.

### 14. Social and Shorts
9:16 hook title, vertical captions, progress bar, swipe/loop end, comment card,
profile card, subscribe/follow CTA, Shorts chapter slice frame.

### 15. Transitions
Fade, slide, wipe, zoom blur, morph-like scale, page turn, glitch, light leak,
shape wipe, chapter transition. Transitions must not hide missing Stage 04 work.

### 16. Overlays and annotation
Arrow, ring highlight, underline, callout, label, badge, stamp, check/cross,
spotlight dim, magnifier, measurement line.

### 17. Audio visualization
Waveform, audiogram, voice activity, music beat bars, volume ducking indicator,
chapter waveform markers.

### 18. Maps and location
Map zoom, route draw, pin drop, city label, onsite/online network map.

### 19. 3D and advanced effects
3D card tilt, extruded text, particle field, shader background, motion blur,
depth parallax. This is last priority because render cost and failure risk are
highest.

### 20. Scene templates
Hook scene, problem scene, explanation scene, demo scene, proof scene,
comparison scene, process scene, recap scene, CTA/end scene, weekly episode
chapter scene, Shorts repurpose scene.

## Import rules

1. Prefer official Remotion packages first.
2. Prefer MIT copy-in source over runtime dependencies.
3. Record source and license before copying code.
4. Remove telemetry, paid assets, remote fonts, and hidden network calls.
5. No `Math.random()`, `Date.now()`, or nondeterministic render behavior.
6. Every component must work at 1920x1080; Shorts components also at 1080x1920.
7. Every component gets a preview composition and contact-sheet stills.
8. Typecheck, lint, composition listing, and preview render must pass.
9. Mark status as `candidate`, `preview-pass`, `ready`, or `rejected`.
10. Stage 04 may use only `ready` components unless James approves an exception.

## Batch plan

### Batch A — Library skeleton and registry
Create `src/library/` categories, registry, metadata schema, preview index,
and license ledger format. No upstream component import yet.

### Batch B — Core ready set
Curate theme, motion, typography, captions, layouts, diagrams, overlays, and
transitions. Target 24 checked components.

### Batch C — Production set
Add screen recording, raw video, code/terminal, product/AI demo, data-viz,
audio visualization, and social/Shorts. Target another 24 checked components.

### Batch D — Scene templates
Compose checked components into hook, explanation, demo, process, comparison,
recap, end, chapter, and Shorts templates.

### Batch E — Acceptance
Build one new 30-second Stage 04 scene using only `ready` library components,
present contact sheet, stop for James person check, and only then render.

## Out of scope until separately approved

- Paid component packs or subscriptions.
- Importing an entire upstream catalog.
- Cloudflare/R2 changes.
- Publishing or uploading videos.
- Changing ICM stage folders or gates.
- Replacing Remotion with another engine.
