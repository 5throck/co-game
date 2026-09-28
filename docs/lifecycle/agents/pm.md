# Agent Governance Record — pm

## Overview

- **Agent Name**: pm
- **Role**: Project Manager (PM) Agent — variant override extending common PM template
- **Phase**: production

## Phase History

- **2026-08-12**: Initial release — governance record created as part of lifecycle documentation standardization.
- **2026-09-28**: Tier/model metadata added to frontmatter (`tier:` map — medium across claude/gemini/antigravity/gemini-cli per AGENTS.md §3.6 — and `model: inherit`), closing the VERSION_MANIFEST drift WARNING "Agent pm missing tier or model metadata". Version 1.1.1 → 1.1.2. Metadata-only change; no behavior or dispatch-policy change.

## Acceptance Criteria

- [x] Defined in `agents/pm.md`
- [x] Follows standard agent structure
- [x] Validated by `scripts/validate-agents.ts`
