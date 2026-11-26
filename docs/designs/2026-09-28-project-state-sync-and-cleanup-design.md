# Design: Project-State Sync and Cleanup (2026-09-28)

- **Spec ID**: 2026-09-28-project-state-sync-and-cleanup
- **Date**: 2026-09-28
- **Author**: PM (session dispatch)
- **Status**: Implemented
- **Related**: ADR-0074 (Universal Design Gate), ADR-0076 (graft fleet integration, workspace root), ADR-0079 (Simplified Technical English), graft upstream issue #1048

## 1. Context

A state review of the co-game repository on 2026-09-28 found three drift classes.

1. **Identity drift**: `docs/project.md` was still the seeded TODO stub. The project hosts four game projects (`pacman`, `portal`, `bubble-bobble`, `donkey-kong`), a shared ECS library (`src/ecs/`), and runs on template common v0.7.0 — none of this was recorded in the project-owned identity file.
2. **Graft 0.19.0 refresh dirt**: running graft (v0.19.0) on 2026-09-28 rewrote tracked files:
   - `.mcp.json` and `opencode.json`: launcher simplified from `graft mcp @nanonets/graft` / `graft mcp bunx @nanonets/graft` to `graft mcp` (native launch). No machine-local content. Acceptable.
   - `.claude/settings.json`: hook ordering normalized by graft. No machine-local content. Acceptable.
   - `.claude/skills/graft/SKILL.md`: new file, byte-identical to `templates/common/.claude/skills/graft/SKILL.md` (ADR-0076 D6 anti-drift check passes). Acceptable.
   - `.claude/helpers/graft-hooks.cjs` and `graft-statusline.cjs`: graft **re-baked a machine-local absolute path** (`/Users/techcross/.bun/install/global/...`) into these tracked files, re-introducing the exact regression that the committed issue-#1048 fix removed. Not acceptable to commit.
3. **Manifest drift**: the new graft skill was absent from `docs/VERSION_MANIFEST.md` (audit FAIL: "VERSION_MANIFEST drift detected").

## 2. Requirements

1. Fill `docs/project.md` with the real project description, type, and layout. Do not change seeded section headings.
2. Keep every tracked helper file free of machine-local paths.
3. Keep graft working on this machine after the helper revert.
4. Delete session-local files that no tool reads.
5. Do not delete any file that a script, template, or governance document references.
6. Regenerate `docs/VERSION_MANIFEST.md` and pass `bun scripts/audit.ts`.

## 3. Decisions

### D1 — Helper regression: revert tracked files, move the baked path to the untracked override

`git checkout -- .claude/helpers/graft-hooks.cjs .claude/helpers/graft-statusline.cjs` restores the dynamic-resolution implementation. The machine-local dist path moves into the untracked sibling `.claude/helpers/graft.local.json` as `{"baked": "<path>"}` — the exact override channel the committed code reads. `.gitignore` already excludes `graft.local.json` (issue #1048).

**Known open risk** (recorded in the committed helper comment): graft's session-start hook may rewrite the tracked helpers again on a future graft upgrade. The follow-up — moving the helpers out of graft's rewrite scope — is an upstream/workspace-root concern, not resolvable inside this repository. Flagged in the memory log for the workspace-root PM.

### D2 — Accept the graft 0.19.0 launcher simplification in `.mcp.json` / `opencode.json`

The `graft mcp` form carries no machine-local data and only requires the `graft` binary on PATH, which the committed configs already assume. The files are project-owned under ADR-0076 D4 (`JSON_MERGE_FILES`), so the divergence from the template's launcher form survives upgrades by union merge. Note for the next fleet sync: the workspace template still carries the `@nanonets/graft` package-arg form; adopting the graft 0.19.x launcher form fleet-wide is a workspace-root decision.

### D3 — Commit the graft skill copy

`.claude/skills/graft/SKILL.md` is byte-identical to the template copy (ADR-0076 D6). Committing it closes the manifest drift once regenerated.

### D4 — Keep-list for suspected-unused root artifacts (verified referenced — do not delete)

| Artifact | Referenced by |
|----------|---------------|
| `scripts-snapshot.json` | `scripts/lib/upgrade-policy.ts` |
| `decisions/gates.yaml` | `generate-skill-graph.ts`, `migrate-quality-gates.ts`, `validate-raci.ts`, `bootstrap-stages.ts` |
| `governance/raci.yaml` | `generate-raci.ts`, `validate-raci.ts`, `generate-skill-graph.ts` |
| `process/stages.yaml` | `bootstrap-stages.ts`, `validate-process.ts`, `generate-skill-graph.ts` |
| `procedures/*.yaml` | stage/procedure validators, skill graph |
| `PROMOTION_CHECKLIST.md` | `audit.ts`, `validate-templates.ts`, `validate-variant-readiness.ts` |
| `docs/*.template.*` | `scripts/helpers/scaffold-markers.ts`, `validate-templates.ts` |
| `src/ecs/` | root `tests/ecs-core.test.ts`, `tests/arcade-puzzle-template.test.ts`, `docs/scene-management.md` |
| `memory/archive/` | local-only history (gitignored by design) |

### D5 — Delete-list

| Path | Reason |
|------|--------|
| `.zcode/plans/plan-sess_84413a90-0813-45ea-8beb-a2a2be4c9e3c.md` | Session-local plan file from a finished session. `.zcode/` is gitignored; no tool reads old plan files. |

No other junk classes were found (no `.DS_Store`, `*.bak`, `*.tmp`, `nul` artifacts outside gitignored trees).

### D6 — Same-day follow-up: resolve the open issues from §5/Consequences

**D6.1 — README_ko manifest warning (fixed at L0, L1, and L2).** The manifest generator skipped only `README.md` in `collectAgents()`, so variant docs like `agents/README_ko.md` were parsed as agents. `scripts/validate-agents.ts` already excludes `README(_\w+)?\.md` (any language); the generator now uses the same regex. Applied identically in three copies: workspace root `scripts/`, `templates/common/scripts/` (the sync source — makes the fix durable across upgrades), and this project's `scripts/` copy.

**D6.2 — pm tier/model metadata (variant-local).** `agents/pm.md` frontmatter gains a `tier:` map (medium across claude/gemini/antigravity/gemini-cli, per AGENTS.md §3.6 Medium-tier mapping) and `model: inherit`, matching the format of the other variant agents (e.g. `game-developer.md`). Version 1.1.1 → 1.1.2; `docs/lifecycle/agents/pm.md` Phase History records the change. Metadata-only; no dispatch-policy change.

**D6.3 — security-check command-skill integration (variant-local).** The `.claude/commands/security-check.md` command had no same-named skill and is not in `COMMAND_SKILL_EXEMPT`. Resolution follows the established `source-command-<name>` alias pattern (`source-command-commit-push-pr` precedent): a thin redirect skill to `skills/security-scan/`, mirrored to all four platform skill dirs (`.claude/`, `.gemini/`, `.codex/`, `.agents/`). Adding it to `COMMAND_SKILL_EXEMPT` was rejected: that set lives in a template-synced script, so a local edit would not survive upgrades.

**D6.4 — graft re-bake guard (variant audit hook).** New `scripts/audit-variant.ts` (the ADR-0044 §27 pluggable hook; runs in full audit and pre-commit `--lifecycle-only` mode): FAILs the audit when any tracked file carries a machine-local absolute path (`/Users/<name>/`, `/home/<name>/`) in code/config surfaces, WARNs for docs/memory hits, and WARNs when the untracked `graft.local.json` override is absent. Verified both ways: passes on the clean tree, exits 1 on an injected baked path. Registered in `scripts/SCRIPTS.md` (layer `common`); a pre-existing malformed `regenerate-agents-md.ts` row (9 cells; layer/pair shifted) was repaired to `L0+L1` — the file ships in `templates/common/scripts/`, which the L3 context checker requires for the file to count as registered.

## 4. Verification

1. `git status` shows no modified `.claude/helpers/*.cjs`.
2. `node -e "require('<repo>/.claude/helpers/graft-hooks.cjs')"` loads without error (override resolves).
3. `bun scripts/audit.ts` exits green.
4. `docs/project.md` contains no `TODO(project-overview)` markers.
5. D6 additions: `docs/VERSION_MANIFEST.md` drift section reads "No drift detected"; `bun scripts/verify-scripts.ts --verify` exits clean; `audit-variant.ts` negative test exits 1; workspace-root audit also exits green after the L0/L1 generator edit.

## 5. Consequences

- Positive: project identity is accurate for every AI tool that reads `docs/project.md`; tracked helpers stay clean across graft upgrades on this machine; audit is green; the three manifest WARNINGs are resolved with zero behavior changes to dispatch or skills.
- Cost: `graft.local.json` must be recreated per machine (one file, one field). If graft re-bakes the helpers again, audit now blocks the commit (D6.4) and the D1 revert applies. The L0/L1 generator edit lives in the workspace-root repository and must ride its normal review/PR flow.
- Neutral: launcher-form divergence from the template is recorded, not acted on, in this repository.

## Addendum — Hook declaration (2026-11-27, T-20261126-006)

Owner ruling 2026-11-26 (workspace governance ticket T-20261126-006) directed a declared-or-inert assessment of `scripts/audit-variant.ts` (the D6.4 graft re-bake guard). Assessment (2026-11-27): the hook runs green through containment (`bun scripts/audit-variant.ts`, exit 0); it covers the graft-#1048 machine-path re-bake invariant, which the generic audit.ts does not scan for; and it has never been declared — `variant.json` carries no `script_manifest`, so activation has been via audit.ts §27's conventional-path probe, which runs the hook unconditionally of any declaration.

**Decision: declare the hook.** `variant.json` gains `script_manifest.local = [{name: "audit-variant", path: "scripts/audit-variant.ts"}]` (co-newbiz house shape; the canonical form of AGENTS.md "Pluggable Variant Audit Hooks"). Runtime behavior is unchanged — the declared path is the same file §27 already selected first — but a future deletion of the hook now surfaces as a §27 declared-but-missing WARN instead of skipping silently.
