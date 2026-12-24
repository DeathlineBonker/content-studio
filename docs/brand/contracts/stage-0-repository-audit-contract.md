# Stage 0 Contract — Repository Audit and Freeze

Status: planning only. Execution requires James approval of this exact contract.

## Big picture

Before refining the repository or building the on-brand design system, establish
exact GitHub and local state. The generic library is mechanics; the brand
library is identity. Stage 0 prevents moving, deleting, or duplicating files
without knowing what is canonical, what is local-only, and which PRs/branches
already exist.

## Goal

Produce a verified inventory of `DeathlineBonker/content-studio` and the local
working copy, then stop for James approval of the refine order.

## Exact actions

1. Read repository entry files:
   - `AGENTS.md`
   - `.agents/skills/content-engine-operator/SKILL.md`
   - `CLAUDE.md`
   - `CONTEXT.md`
   - `docs/content-engine-contract.md`
   - `docs/experiment-log.md`
   - `docs/brand-design-system-roadmap.md`
2. Verify GitHub `main` HEAD commit and latest relevant commits.
3. List open pull requests with title, branch, state, and changed-file summary.
4. List branches and identify stale/duplicate branches without deleting them.
5. List GitHub Actions workflows and latest run status for CI, Render Pilot,
   Transcribe, and Render Video.
6. Inventory local working copy status: modified, untracked, ignored, and
   generated files.
7. Compare local files against GitHub `main` for:
   - `src/library/**`
   - `src/Root.tsx`
   - `docs/**`
   - `.github/workflows/**`
   - `videos/**`
   - `stages/**`
   - `_shared/**`
   - `package.json`
   - `package-lock.json`
8. Classify every relevant path as one of:
   - canonical
   - local-only
   - GitHub-only
   - generated
   - experiment
   - duplicate
   - obsolete candidate
   - unknown / needs James decision
9. Record risks: divergence, missing workflow write access, public-repo asset
   exposure, generated files, duplicate libraries, and uncommitted stage work.
10. Propose exact refine order for Stage 1 onward without executing it.

## Exact files changed

Create only:

- `docs/brand/repository-audit.md`
- `docs/brand/open-prs-and-branches.md`

No other repository file may be created, modified, moved, renamed, or deleted
in Stage 0.

## Exact resources

- GitHub repository: `DeathlineBonker/content-studio`
- Branch: `main`
- Local working copy: `~/workspace/projects/content-studio-repair`
- Read-only GitHub PR/branch/workflow inspection
- Read-only local filesystem/Git status inspection

## Out of scope

- No code refactor.
- No component changes.
- No library folder moves.
- No workflow edits or workflow dispatch.
- No PR merge, close, reopen, or branch deletion.
- No file deletion.
- No Cloudflare changes.
- No brand asset import.
- No Stage 1 execution.

## Stop conditions

Stop and report before writing audit files if:

- GitHub `main` cannot be verified.
- Open PRs/branches cannot be listed.
- Local working copy path is missing or does not match the repository.
- A file classification would require guessing ownership or intent.
- Any action would require modifying a file outside the two audit documents.

## Acceptance criteria

- `docs/brand/repository-audit.md` states verified GitHub HEAD, local state,
  drift, classification, risks, and unknowns.
- `docs/brand/open-prs-and-branches.md` lists every open PR and branch found,
  or explicitly states none were found from the verified source.
- Facts, assumptions, proposals, and unknowns are separated.
- No file outside the two audit documents changed.
- Report ends with one decision for James: approve Stage 1 contract generation,
  revise Stage 0 findings, or stop.

## Person check

James reviews the audit and refine order. Stage 1 contract is generated only
after James approves moving forward.
