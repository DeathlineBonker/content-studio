---
name: icm-orchestrator
description: Route ICM video work to exactly one stage skill and enforce gates. Use before any content-engine stage work.
---

# icm-orchestrator

Read content.json + check.md. Identify current stage/person-check. Load only that stage skill. Never skip/reorder. Execute only approved contract. Stop at person check.

## Provenance
- Format: Agent Skills specification (adopted).
- Stage/gate: ICM Jake Van Clief structure + James hard rules (adapted).
- Remotion mechanics: official remotion-dev/skills (adopted reference, do not rewrite).
- Custom only: person-check gate, language fields, Ilham Safari brand, GitHub Actions compute/commit-back, MCP operator.
