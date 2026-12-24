# Ilham Safari Brand Design System Roadmap

Status: planning. No stage in this roadmap is approved for execution until
James approves that exact stage/batch.

## Decision

The generic public-source library is sufficient as mechanics. It is not the
brand. From now on, new visual work focuses on reusable on-brand components:
design tokens, typography, backgrounds, avatar, character, objects, diagrams,
captions, layouts, scenes, and templates.

Generic components may be used underneath only after they are re-skinned by the
brand system. A generic dark-blue SaaS look is not acceptable as final content.

## Brand source of truth

- Production website: `https://ilhamsafari.com`
- Google Drive folder: `Branding`
- `00 - Master Brand Bible (Ilham Safari)` v2.0
- `Design.md`
- `03 - Spesifikasi Video Remotion (Code-to-Video)` v2.0
- `ILHAMSAFARI-Complete-Brand-Assets-2026.zip`

Canonical identity:

- Philosophy: craftsmanship, deliberate pacing, contemplative depth, quiet
  technical mastery; Japanese bookmaking aesthetic meets AI orchestration.
- Persona: AI Systems Orchestrator / experienced human director.
- Voice: humble, calm, articulate, grounded, practical, tested, teacherly.
- Anti-hype: no generic AI buzzwords or exaggerated claims.
- Light canvas: `#FBF9F5`
- Linen surface: `#F4F0E8`
- Soot ink: `#1C1A18`
- Graphite: `#5E5953`
- Hairline: `#E3DDD3`
- Dried sage: `#3F5244`
- Dark canvas: `#181816`
- Dark card: `#23221E`
- Warm linen text: `#EAE6DF`
- Dark hairline: `#2E2C27`
- Muted sage: `#7C9282`
- Display font: Cormorant Garamond
- Body/UI font in bible: Times New Roman
- Mono font: JetBrains Mono or SF Mono
- Monogram: interlocking `IS`, clear space 50% of monogram width.

Content adaptation rule: preserve identity, but caption/UI readability must be
tested at phone size. If Times New Roman fails caption QC, James decides the
functional caption font; the agent does not silently replace the brand font.

## Target repository structure

```text
content-studio/
  AGENTS.md
  CLAUDE.md
  CONTEXT.md
  docs/
    brand-design-system-roadmap.md
    brand/
      README.md
      audit-production-website.md
      audit-brand-bible.md
      design-principles.md
      typography.md
      color.md
      motion.md
      imagery.md
      component-taxonomy.md
      acceptance.md
    component-library-plan.md
    remotion-resource-catalog.md
  _shared/
    brand/
      README.md
      licenses.md
      logos/
      monograms/
      avatars/
      fonts/
      textures/
      references/
    licenses.md
    visual-system.md
    sound.md
  src/
    library/
      README.md
      registry.ts
      types.ts
      generic/
        README.md
        motion/
        typography/
        captions/
        layouts/
        diagrams/
        overlays/
        transitions/
        screen-recording/
        raw-video/
        code-terminal/
        product-demo/
        data-viz/
        audio-visual/
        social-shorts/
        templates/
        previews/
      brand/
        ilhamsafari/
          README.md
          CONTEXT.md
          index.ts
          registry.ts
          tokens/
            colors.ts
            typography.ts
            spacing.ts
            radius.ts
            shadows.ts
            motion.ts
            safe-areas.ts
            index.ts
          primitives/
            PaperSurface.tsx
            Hairline.tsx
            SageBadge.tsx
            Eyebrow.tsx
            Monogram.tsx
            Wordmark.tsx
            index.ts
          backgrounds/
            ArchivalPaper.tsx
            HairlineGrid.tsx
            DarkRoom.tsx
            LinenPlate.tsx
            EditorialMargin.tsx
            index.ts
          typography/
            DisplayTitle.tsx
            KineticTitle.tsx
            ChapterTitle.tsx
            Quote.tsx
            LowerThird.tsx
            index.ts
          captions/
            EditorialCaption.tsx
            WordHighlightCaption.tsx
            ShortsCaption.tsx
            index.ts
          avatars/
            JamesAvatar.tsx
            NanaAvatar.tsx
            OperatorAvatar.tsx
            expressions.ts
            poses.ts
            index.ts
          characters/
            OrchestratorCharacter.tsx
            BuilderCharacter.tsx
            ReviewerCharacter.tsx
            poses.ts
            gestures.ts
            index.ts
          objects/
            RepositoryObject.tsx
            FolderObject.tsx
            VoiceFileObject.tsx
            BrowserObject.tsx
            PhoneObject.tsx
            TerminalObject.tsx
            SystemMapObject.tsx
            QuestObject.tsx
            index.ts
          diagrams/
            FiveStagePipeline.tsx
            SystemArchitecture.tsx
            FolderTree.tsx
            WorkflowMap.tsx
            BeforeAfter.tsx
            index.ts
          layouts/
            EditorialSplit.tsx
            ArchivalPlate.tsx
            DarkInsetPlate.tsx
            StackedSheets.tsx
            MarginLayout.tsx
            index.ts
          scenes/
            HookScene.tsx
            ProblemScene.tsx
            ExplanationScene.tsx
            DemoScene.tsx
            ProofScene.tsx
            ProcessScene.tsx
            RecapScene.tsx
            EndScene.tsx
            ShortsScene.tsx
            index.ts
          previews/
            BrandTokensPreview.tsx
            BrandBackgroundsPreview.tsx
            BrandTypographyPreview.tsx
            BrandCharactersPreview.tsx
            BrandObjectsPreview.tsx
            BrandScenesPreview.tsx
            index.ts
  stages/
    00_source/
    01_voice/
    02_transcript/
    03_cues/
    04_scene/
    05_render/
  videos/
    <slug>/
      AGENTS.md
      video.json
      00_source/
      01_voice/
      02_transcript/
      03_cues/
      04_scene/
      05_render/
```

ICM rule remains unchanged: library work is factory work. Video production
still moves one stage at a time with person-check gates. Stage 04 composes
from `ready` brand components first; generic components are fallback mechanics.

## Stage 0 — Repository audit and freeze

Goal: know exact GitHub state before refining structure.

Exact actions:

1. Read `AGENTS.md`, operator skill, `CLAUDE.md`, `CONTEXT.md`, contract,
   experiment log, and this roadmap.
2. Verify GitHub `main` HEAD and compare with local working copy.
3. List open PRs, branches, workflows, and uncommitted local files.
4. Classify files as canonical, generated, experiment, duplicate, or obsolete.
5. Record which files exist only locally and which exist on GitHub.
6. Do not move, delete, rename, or rewrite files in this stage.

Exact files changed:

- Create `docs/brand/repository-audit.md`
- Create `docs/brand/open-prs-and-branches.md`

Out of scope: code refactor, component changes, workflow changes, deletion.

Acceptance: James can see exact repo state, PR list, drift, and proposed
refine order. Stop for approval.

## Stage 1 — Brand audit and design principles

Goal: turn website + Brand Bible into enforceable design rules.

Exact actions:

1. Audit production `ilhamsafari.com` visually and textually.
2. Extract Master Brand Bible, `Design.md`, and Remotion specification.
3. Inventory logo, monogram, avatar, covers, favicons, publishing templates.
4. Define distinctive vs generic patterns.
5. Define banned patterns: generic AI gradients, dark-blue SaaS cards,
   buzzwords, uniform bento grids, bouncy cartoon motion.
6. Define content adaptation questions needing James decision, especially
   caption font readability.

Exact files changed:

- Create `docs/brand/README.md`
- Create `docs/brand/audit-production-website.md`
- Create `docs/brand/audit-brand-bible.md`
- Create `docs/brand/design-principles.md`
- Create `docs/brand/typography.md`
- Create `docs/brand/color.md`
- Create `docs/brand/motion.md`
- Create `docs/brand/imagery.md`
- Create `docs/brand/component-taxonomy.md`
- Create `docs/brand/acceptance.md`

Out of scope: code, assets import, repo restructure.

Acceptance: James approves principles, banned patterns, and open font decision.

## Stage 2 — Library restructure: generic vs brand

Goal: separate mechanics from identity without breaking existing previews.

Exact actions:

1. Create `src/library/generic/` and `src/library/brand/ilhamsafari/`.
2. Move existing generic category folders under `generic/` in one controlled
   refactor, or keep compatibility re-exports if moving breaks imports.
3. Update registry metadata with `origin: generic | brand`.
4. Update preview imports and `src/Root.tsx` only where paths changed.
5. Keep all 60 existing components available; do not delete them.
6. Run typecheck, lint, composition listing.

Exact files changed:

- Modify `src/library/README.md`
- Modify `src/library/types.ts`
- Modify `src/library/registry.ts`
- Create `src/library/generic/README.md`
- Create `src/library/brand/ilhamsafari/README.md`
- Create `src/library/brand/ilhamsafari/CONTEXT.md`
- Create `src/library/brand/ilhamsafari/index.ts`
- Create `src/library/brand/ilhamsafari/registry.ts`
- Move existing generic folders under `src/library/generic/`
- Modify affected imports in `src/library/**` and `src/Root.tsx`

Out of scope: new brand components, visual redesign, workflow changes.

Acceptance: typecheck/lint/compositions pass; generic and brand folders are
clearly separated; no component lost.

## Stage 3 — Brand assets and fonts

Goal: bring official assets into the repo with license/provenance.

Exact actions:

1. Copy selected logo, monogram, avatar, and publishing assets from the brand
   asset ZIP into `_shared/brand/`.
2. Record source, date, owner, and usage rules in `_shared/brand/licenses.md`.
3. Add Cormorant Garamond and JetBrains Mono through approved font route.
4. Test Times New Roman availability; do not bundle a font file without license.
5. Create font loading helpers for Remotion.
6. Verify assets render in a preview composition.

Exact files changed:

- Create `_shared/brand/README.md`
- Create `_shared/brand/licenses.md`
- Add selected files under `_shared/brand/logos/`
- Add selected files under `_shared/brand/monograms/`
- Add selected files under `_shared/brand/avatars/`
- Add approved font files or font loader under `_shared/brand/fonts/`
- Create `src/library/brand/ilhamsafari/tokens/fonts.ts`
- Modify `src/library/brand/ilhamsafari/index.ts`
- Modify `src/Root.tsx` only to register brand asset preview if needed
- Create `src/library/brand/ilhamsafari/previews/BrandAssetsPreview.tsx`

Out of scope: avatar character design, scene templates, final render.

Acceptance: official assets and fonts render correctly; provenance recorded;
James approves asset selection.

## Stage 4 — Brand tokens and primitives

Goal: encode the design system as reusable code.

Exact actions:

1. Implement color, typography, spacing, radius, shadow, motion, safe-area
   tokens from Brand Bible and `Design.md`.
2. Implement paper surface, hairline, sage badge, eyebrow, monogram, wordmark.
3. Create token preview at 16:9 and 9:16.
4. Render stills/contact sheet and inspect.
5. Mark only checked primitives `ready`.

Exact files changed:

- Create `src/library/brand/ilhamsafari/tokens/colors.ts`
- Create `src/library/brand/ilhamsafari/tokens/typography.ts`
- Create `src/library/brand/ilhamsafari/tokens/spacing.ts`
- Create `src/library/brand/ilhamsafari/tokens/radius.ts`
- Create `src/library/brand/ilhamsafari/tokens/shadows.ts`
- Create `src/library/brand/ilhamsafari/tokens/motion.ts`
- Create `src/library/brand/ilhamsafari/tokens/safe-areas.ts`
- Create `src/library/brand/ilhamsafari/tokens/index.ts`
- Create `src/library/brand/ilhamsafari/primitives/PaperSurface.tsx`
- Create `src/library/brand/ilhamsafari/primitives/Hairline.tsx`
- Create `src/library/brand/ilhamsafari/primitives/SageBadge.tsx`
- Create `src/library/brand/ilhamsafari/primitives/Eyebrow.tsx`
- Create `src/library/brand/ilhamsafari/primitives/Monogram.tsx`
- Create `src/library/brand/ilhamsafari/primitives/Wordmark.tsx`
- Create `src/library/brand/ilhamsafari/primitives/index.ts`
- Create `src/library/brand/ilhamsafari/previews/BrandTokensPreview.tsx`
- Modify `src/library/brand/ilhamsafari/registry.ts`
- Modify `src/Root.tsx` to register preview

Acceptance: contact sheet looks like Ilham Safari, not generic SaaS; James
person-checks tokens/primitives before backgrounds.

## Stage 5 — Brand backgrounds and typography

Goal: create ownable visual surfaces and title system.

Exact actions:

1. Build archival paper, hairline grid, dark room, linen plate, editorial
   margin backgrounds.
2. Build display title, kinetic title, chapter title, quote, lower third.
3. Test long Indonesian text, English text, 16:9, and 9:16.
4. Render stills/contact sheet and inspect text fit.

Exact files changed:

- Create `src/library/brand/ilhamsafari/backgrounds/ArchivalPaper.tsx`
- Create `src/library/brand/ilhamsafari/backgrounds/HairlineGrid.tsx`
- Create `src/library/brand/ilhamsafari/backgrounds/DarkRoom.tsx`
- Create `src/library/brand/ilhamsafari/backgrounds/LinenPlate.tsx`
- Create `src/library/brand/ilhamsafari/backgrounds/EditorialMargin.tsx`
- Create `src/library/brand/ilhamsafari/backgrounds/index.ts`
- Create `src/library/brand/ilhamsafari/typography/DisplayTitle.tsx`
- Create `src/library/brand/ilhamsafari/typography/KineticTitle.tsx`
- Create `src/library/brand/ilhamsafari/typography/ChapterTitle.tsx`
- Create `src/library/brand/ilhamsafari/typography/Quote.tsx`
- Create `src/library/brand/ilhamsafari/typography/LowerThird.tsx`
- Create `src/library/brand/ilhamsafari/typography/index.ts`
- Create `src/library/brand/ilhamsafari/previews/BrandBackgroundsPreview.tsx`
- Create `src/library/brand/ilhamsafari/previews/BrandTypographyPreview.tsx`
- Modify `src/library/brand/ilhamsafari/registry.ts`
- Modify `src/Root.tsx` to register previews

Acceptance: backgrounds/titles are recognizably on-brand at thumbnail size;
James person-checks before avatar/character.

## Stage 6 — Avatar, character, and objects

Goal: create reusable custom visual actors and props.

Exact actions:

1. Define avatar/character style from brand: editorial, calm, human, not
   cartoonish, not generic AI mascot.
2. Build James/Nana/operator avatar variants only from approved references.
3. Build orchestrator/builder/reviewer character poses and gestures.
4. Build repository, folder, voice file, browser, phone, terminal, system map,
   and quest objects.
5. Every component gets variants, states, preview, and metadata.
6. Render contact sheets for avatar, character, and objects separately.

Exact files changed:

- Create `src/library/brand/ilhamsafari/avatars/JamesAvatar.tsx`
- Create `src/library/brand/ilhamsafari/avatars/NanaAvatar.tsx`
- Create `src/library/brand/ilhamsafari/avatars/OperatorAvatar.tsx`
- Create `src/library/brand/ilhamsafari/avatars/expressions.ts`
- Create `src/library/brand/ilhamsafari/avatars/poses.ts`
- Create `src/library/brand/ilhamsafari/avatars/index.ts`
- Create `src/library/brand/ilhamsafari/characters/OrchestratorCharacter.tsx`
- Create `src/library/brand/ilhamsafari/characters/BuilderCharacter.tsx`
- Create `src/library/brand/ilhamsafari/characters/ReviewerCharacter.tsx`
- Create `src/library/brand/ilhamsafari/characters/poses.ts`
- Create `src/library/brand/ilhamsafari/characters/gestures.ts`
- Create `src/library/brand/ilhamsafari/characters/index.ts`
- Create `src/library/brand/ilhamsafari/objects/RepositoryObject.tsx`
- Create `src/library/brand/ilhamsafari/objects/FolderObject.tsx`
- Create `src/library/brand/ilhamsafari/objects/VoiceFileObject.tsx`
- Create `src/library/brand/ilhamsafari/objects/BrowserObject.tsx`
- Create `src/library/brand/ilhamsafari/objects/PhoneObject.tsx`
- Create `src/library/brand/ilhamsafari/objects/TerminalObject.tsx`
- Create `src/library/brand/ilhamsafari/objects/SystemMapObject.tsx`
- Create `src/library/brand/ilhamsafari/objects/QuestObject.tsx`
- Create `src/library/brand/ilhamsafari/objects/index.ts`
- Create `src/library/brand/ilhamsafari/previews/BrandCharactersPreview.tsx`
- Create `src/library/brand/ilhamsafari/previews/BrandObjectsPreview.tsx`
- Modify `src/library/brand/ilhamsafari/registry.ts`
- Modify `src/Root.tsx` to register previews

Acceptance: James approves likeness/style/poses/objects. No final scene uses
unapproved avatar/character.

## Stage 7 — Brand diagrams, captions, and layouts

Goal: make explanation scenes ownable and readable.

Exact actions:

1. Build five-stage pipeline, system architecture, folder tree, workflow map,
   before/after diagrams in brand style.
2. Build editorial caption, word-highlight caption, Shorts caption.
3. Test caption readability on phone-size preview.
4. Build editorial split, archival plate, dark inset plate, stacked sheets,
   margin layouts.
5. Render contact sheet and inspect.

Exact files changed:

- Create `src/library/brand/ilhamsafari/diagrams/FiveStagePipeline.tsx`
- Create `src/library/brand/ilhamsafari/diagrams/SystemArchitecture.tsx`
- Create `src/library/brand/ilhamsafari/diagrams/FolderTree.tsx`
- Create `src/library/brand/ilhamsafari/diagrams/WorkflowMap.tsx`
- Create `src/library/brand/ilhamsafari/diagrams/BeforeAfter.tsx`
- Create `src/library/brand/ilhamsafari/diagrams/index.ts`
- Create `src/library/brand/ilhamsafari/captions/EditorialCaption.tsx`
- Create `src/library/brand/ilhamsafari/captions/WordHighlightCaption.tsx`
- Create `src/library/brand/ilhamsafari/captions/ShortsCaption.tsx`
- Create `src/library/brand/ilhamsafari/captions/index.ts`
- Create `src/library/brand/ilhamsafari/layouts/EditorialSplit.tsx`
- Create `src/library/brand/ilhamsafari/layouts/ArchivalPlate.tsx`
- Create `src/library/brand/ilhamsafari/layouts/DarkInsetPlate.tsx`
- Create `src/library/brand/ilhamsafari/layouts/StackedSheets.tsx`
- Create `src/library/brand/ilhamsafari/layouts/MarginLayout.tsx`
- Create `src/library/brand/ilhamsafari/layouts/index.ts`
- Modify `src/library/brand/ilhamsafari/registry.ts`
- Modify `src/Root.tsx` only if new preview registration is needed

Acceptance: diagrams/captions/layouts pass contact-sheet and phone readability
person check.

## Stage 8 — Brand scene templates

Goal: compose checked brand components into reusable scenes.

Exact actions:

1. Build hook, problem, explanation, demo, proof, process, recap, end, and
   Shorts scenes from `ready` brand components only.
2. Create preview composition covering every template.
3. Render stills/contact sheet.
4. Mark templates `ready` only after James person check.

Exact files changed:

- Create `src/library/brand/ilhamsafari/scenes/HookScene.tsx`
- Create `src/library/brand/ilhamsafari/scenes/ProblemScene.tsx`
- Create `src/library/brand/ilhamsafari/scenes/ExplanationScene.tsx`
- Create `src/library/brand/ilhamsafari/scenes/DemoScene.tsx`
- Create `src/library/brand/ilhamsafari/scenes/ProofScene.tsx`
- Create `src/library/brand/ilhamsafari/scenes/ProcessScene.tsx`
- Create `src/library/brand/ilhamsafari/scenes/RecapScene.tsx`
- Create `src/library/brand/ilhamsafari/scenes/EndScene.tsx`
- Create `src/library/brand/ilhamsafari/scenes/ShortsScene.tsx`
- Create `src/library/brand/ilhamsafari/scenes/index.ts`
- Create `src/library/brand/ilhamsafari/previews/BrandScenesPreview.tsx`
- Modify `src/library/brand/ilhamsafari/registry.ts`
- Modify `src/Root.tsx` to register preview

Acceptance: templates look like one brand system across 16:9 and 9:16; James
passes/revises before acceptance video.

## Stage 9 — ICM acceptance video

Goal: prove the brand library inside the locked ICM stages.

Exact actions:

1. Use an approved voice or create Stage 01 with person check.
2. Stage 02 transcript from actual voice; person check.
3. Stage 03 cues pinned to exact transcript phrases; person check.
4. Stage 04 scene composed only from `ready` brand components/templates.
5. Contact sheet + caption-sync QC; stop for James Stage 04 pass/revise.
6. Only after Stage 04 pass, Stage 05 render through GitHub Actions.
7. Verify artifact, ffprobe, thumbnail, description, final person check.

Exact files changed: only the approved `videos/<slug>/` stage folders,
`video.json`, stage `check.md` files, and composition registration if the
approved batch names it.

Out of scope: new components during acceptance, generic fallback without
James approval, publish/upload without separate approval.

Acceptance: one real on-brand video passes every ICM gate. This closes the
brand library acceptance; generic library remains mechanics only.

## PR discipline

- One stage = one PR or one approved direct-main batch, never mixed.
- PR title format: `brand(stage-N): <exact outcome>`.
- PR body must list exact files, out-of-scope, checks, contact sheet, and
  person-check decision needed.
- No PR merges before typecheck, lint, composition listing, and preview QC.
- No stage starts until previous stage is approved or explicitly waived by James.
- Open PRs are inventoried in Stage 0 before new implementation PRs are opened.
