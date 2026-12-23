---
name: content-engine-operator
description: Operate the ICM content engine in this repository without skipping stage gates. Use for every new video, episode, sample, experiment, scene, caption, transcript, cue, render, Shorts repurpose, or publish package.
---

# Content Engine Operator

The repository is the workplace. The agent is the operator. GitHub Actions is
the render machine. A successful artifact is not proof of a successful video.

## Mandatory read order

Before touching a project, read:

1. `AGENTS.md`
2. `CLAUDE.md`
3. `CONTEXT.md`
4. `docs/content-engine-contract.md`
5. `docs/experiment-log.md`
6. The `stages/NN_*/CONTEXT.md` contract for every stage you will touch
7. The project manifest and existing stage files

State the current stage from files that actually exist. Do not infer stage
completion from chat memory.

## Non-negotiable stage order

```text
00_source (when required)
→ 01_voice
→ 02_transcript
→ 03_cues
→ 04_scene
→ 05_render
→ publish package
```

Never jump to scene or render because the script is known. The actual voice
drives timing.

## Stage gates

### 01_voice

Required evidence:

- `brief.md`
- `script.md`
- final `voice.wav` or `voice.mp3`
- whole-take person check recorded

Stop if the script changed after the voice was made.

### 02_transcript

Required evidence:

- `words.json` generated from the actual voice
- `captions.json` generated from the actual voice
- `transcript.md` with timestamps
- person check comparing transcript to script

Forbidden:

- copying the script and calling it a transcript
- inventing word timings
- manually editing generated timing to make a scene fit

If transcript evidence is missing, run the approved Transcribe workflow or
stop and report the exact blocker.

### 03_cues

Required evidence:

- `cues.md` for humans
- `cues.json` for the scene
- every cue anchored to an exact 3–6 word phrase from the transcript
- `startMs` and `endMs` derived from transcript timing

Stop if an anchor phrase cannot be found. Do not guess timing.

### 04_scene

Required evidence:

- scene reads cues/captions data or constants mechanically derived from them
- captions display the words being spoken at that timestamp
- stills/contact sheet for every section
- visual and caption-sync person check

Forbidden:

- hardcoded scene timing unrelated to cues
- paraphrased captions presented as spoken captions
- declaring success from typecheck, lint, or composition registration

### 05_render

Required evidence before final render:

- all previous gates passed
- contact sheet reviewed
- caption sync reviewed against voice
- exact workflow inputs recorded

Required evidence after render:

- workflow run URL and status
- artifact name, size, and digest when available
- ffprobe result
- final watch/person check or explicit statement that it remains pending

## Success definition

An experiment or video is successful only when all applicable criteria pass:

- correct stage evidence exists;
- voice, visual beats, and captions are synchronized;
- contact sheet has no clipped, overlapping, or unreadable content;
- final artifact exists;
- human review does not find accuracy defects.

If any criterion fails, record `failed` or `partial` in
`docs/experiment-log.md`. Never hide a failure behind a green workflow.

## Batch discipline

Before execution, name:

- exact actions;
- exact files/resources;
- out-of-scope items;
- stop conditions;
- acceptance criteria.

Access is not permission. If work leaves the approved batch, stop and request
a new batch.

## Known failure: EXP-001

EXP-001 failed because the agent copied the script as transcript, guessed cue
timing, hardcoded scene frames, paraphrased captions, and called a rendered
artifact successful. Do not repeat that pattern.

## Cascading folder context

Context loads from broad to narrow, like a human opening folders:

```text
root AGENTS.md
→ operator skill
→ root CONTEXT.md
→ stages/NN_*/AGENTS.md
→ stages/NN_*/CONTEXT.md
→ videos/<slug>/AGENTS.md
→ current stage input/output files
```

Each stage folder explains its own input, output, gate, and stop conditions.
Each project folder records its current stage and evidence. Work only on the
earliest incomplete stage. Do not load or modify later-stage files to bypass
an incomplete earlier gate.
