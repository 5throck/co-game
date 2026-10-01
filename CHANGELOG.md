# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased] 2026-09-01
- **[2026-09-28]**: chore: project-state sync, cleanup, and drift resolution — filled the `docs/project.md` TODO stub with real project identity (4 game projects + shared ECS, template v0.7.0); repaired graft 0.19.0's re-bake of a machine-local path into tracked helpers (issue-#1048 revert + untracked `graft.local.json` override); resolved all three VERSION_MANIFEST drift WARNINGs (README-aware agent skip aligned with validate-agents.ts at L0/L1/L2, `agents/pm.md` tier/model metadata v1.1.2, `source-command-security-check` alias skill ×4 platforms); added `scripts/audit-variant.ts` (§27 pluggable hook) that blocks commits carrying machine-local paths; registered it in SCRIPTS.md and repaired the malformed `regenerate-agents-md.ts` row. Manifest now reports "No drift detected"; full audit green. Design: `docs/designs/2026-09-28-project-state-sync-and-cleanup-design.md`.

- **[2026-09-16]**: chore(upgrade): synced template infrastructure via `upgrade-project.ts` (workspace common v0.6.0 content sync, 2026-09-16 fleet resync) — delivered the managed-block merge fix (AGENTS.md graft block and .gitignore secret patterns verified intact), platform skill mirror catch-up (`upgrade-project` 1.5.0 + 4 uniform skills), validator fleet refresh (`audit.ts` 2.39.0 with the VERSION_MANIFEST gate, `validate-templates.ts` 1.33.0, `lifecycle-sync-audit.ts` 1.14.0), full manifest regeneration, and retirement of the inert `sync-agent-status.ts` copy + its ghost SCRIPTS.md rows.


- **[2026-09-15]**: chore(upgrade): synced template infrastructure via `upgrade-project.ts` (workspace common v0.6.0) — refreshed scripts, agent/skill mirrors (`.claude/`, `.gemini/`, `.codex/`, `.agents/`), `docs/context.md`, `AGENTS.md`, `.githooks/`, and `docs/workspace-schema.json` to pick up governance and lifecycle fixes landed upstream since the last upgrade at the same recorded template version.

- **[2026-09-15]**: docs: design-foundation.md §2b — design process pipeline (principles→tokens→style guide→icons→components→patterns→screens) and design-phase gate; style-neutral (ADR-0066)
- **[2026-09-15]**: docs/_templates: design-review-checklist-template.md added
- **[2026-09-15]**: skills: k-dart 2.0.0 → 2.1.0 — corp_code fallback chain with company.json cross-validation, financial account normalization + summation integrity checks, CFS→BFS fallback, disclosure search presets, shareholder signal, source-document text extraction, shared fetch gate (concurrency/backoff/daily budget)

## [Unreleased] 2026-09-05

### Added
- **[2026-09-15]**: `projects/portal/` — arcade portal: game cards for all registered games, per-game high scores via the `<game-id>-highscore` localStorage convention, fullscreen iframe launcher with keyboard-focus handoff, recent-play ordering, `bun run build:games` bundle pipeline; registry-consistency and score-adapter tests
- **[2026-09-15]**: `projects/donkey-kong/` — classic Donkey Kong (1981) clone: 4 arcade stages (25m girders / 50m elevators / 75m slopes+lifts / 100m rooftop) with round-based difficulty scaling, oil drum fire spawn, arcade skip-bonus ladder (100→300→500→700→800), lightning finale, hammer, procedural Web Audio SFX, hand-redrawn pixel sprites; 28 vitest tests
- **[2026-09-15]**: `projects/bubble-bobble/` — arcade fidelity pass: 100-round progression with per-cycle difficulty, Mighta rock-throwing, Blubbor (INVADER) enemy, two-player co-op (Bob, F/H/T/G), wall cling + wall jump, jump-on-bubble bounce, Skel-Monsta hurry-up chaser; random special-bubble spawn removed (14 new tests)

### Changed
- **[2026-09-15]**: `projects/pacman/` — arcade-fidelity pass: maze replaced with ROM-accurate 28×31 layout (240 dots + 4 pellets), Cruise Elroy mode for Blinky (80%/85% tiers), per-level ghost speed tables wired (previously dead code), arcade fright-duration table, fruit progression bands, READY! stage-start freeze, arcade ghost-house release rules (personal counters + post-death global counter 7/17/32); relative vite base for portal embedding
- **[2026-09-15]**: `projects/bubble-bobble/` — fruit values corrected to arcade values; high-score persistence added under `bubble-bobble-highscore`
- **[2026-09-15]**: `docs/co-game.context.md` — folder structure registered for portal and donkey-kong

## [Unreleased]
- **[2026-10-01]**: chore(governance): require AGENTS.md read-first in platform instruction files — a compact `> **Mandatory**: Read AGENTS.md first and follow its content in every task` callout was added inside the first managed block of templates/common `CLAUDE.md`/`GEMINI.md`/`CODEX.md` and delivered to existing projects via the upgrade positional block merge; `HERMES.md` already carries the directive at its header (ADR-0093) and is unchanged.
- **[2026-10-01]**: chore(upgrade): template sync v0.8.3 delivery (2026-10-01) — workspace `upgrade-project.ts` fleet resync delivering the current template tree: template-version stamp migrated from `.claude/` to the project root, graft skill surfaces delivered to all five platform mirrors, `ci.yml` PROJECT-JOB markers + opt-in `unit-tests` job (ADR-0094), script fleet refresh (`upgrade-policy`, `sync-skills`, `generate-version-manifest`, `verify-platform-lifecycle`), governance doc merges (`agents/pm.md` tier-semantics link, `pm-gateway-workflow`, `workflows`), and registry/schema regeneration (VERSION_MANIFEST, skill-graph, workspace-schema).

- **[2026-09-29]**: chore(upgrade): **template upgrade to v0.8.1 — Claude 5.5 models.** Registry High/Medium tiers move to `claude-opus-5-5` / `claude-sonnet-5-5`; AGENTS.md `tier-model-mapping` blocks refreshed (now delivered by the fixed upstream managed-block merge); agent tier lines carry the tier word only (stale `# <model-id>` comments removed — the registry resolves models).
- **[2026-09-28]**: chore(upgrade): **template upgrade — `Hermes.md` renamed to `HERMES.md` (upstream ADR-0093 Amendment 2).** Hermes Agent discovers its instruction file only as `.hermes.md`/`HERMES.md`, so the mixed-case file was skipped on case-sensitive Linux/Docker hosts. Also delivers the current template scripts, skills, and `.gitignore` (generated `.cursorrules`/`.clauderules` now ignored).

- **[2026-09-21]**: chore(upgrade): fleet resync via upgrade-project 1.37.1 (workspace lifecycle-modernization wave, upstream #1003/#1004) — delivers the 19-skill patch-bump batch withheld by equal-version drift (translate, documentation-writing, script-lifecycle-manager, skill-lifecycle-manager 1.5.0, agent-lifecycle-manager 1.3.0, handbook-sync-audit 1.0.4, ci-triage, finishing-a-development-branch, source-command-commit-push-pr, research-analysis, api-documentation, platform-command/skill-lifecycle-manager, gateguard, meeting-facilitation, zod-contract-gate, k-* family, as applicable), whole-directory sub-file deliveries healing missing-reference gaps (explain-me references et al), the upstream stale-reference fixes (hwp-document-processing renamed to sample-driven-report-writing, sound-synth, psm-loto, presenter-mode, gmp-deviation-capa, completion-inspection, construction-permit-overview, verify-authorization, source-command-celebrate), and the upgraded lifecycle gates (skill-lifecycle-audit 1.5.0 reference-integrity/removal-date checks; agent-lifecycle-audit 1.3.1 owner/handoff/removal-review checks).
- **[2026-09-21]**: fix(skills): complete the handbook v0.6.0 delivery — the 2026-09-20 fleet upgrade delivered `skills/handbook/SKILL.md` but not the skill's sub-files, so the Korean language support content was absent: added `references/KOREAN_LANGUAGE.md` + `references/MAINTENANCE_PLAYBOOK.md`, refreshed `references/AUTHORING_GUIDELINES.md`, `references/QUALITY_CHECKLIST.md`, and `assets/js/copy-code.js` (localized copy feedback labels incl. ko), all re-delivered to the `.claude`/`.gemini`/`.agents`/`.codex` mirrors. Upstream root cause (upgrade-project syncs only `skills/<name>/SKILL.md`) tracked for a workspace-level fix.

### Added
- **[2026-09-15]**: `k-kosis` skill (Korean Statistical Information Service / KOSIS OpenAPI) — promoted from `co-pitch/skills/k-kosis`, registered in `skills/SKILLS.md` (scope: common, l2_propagate).

### Changed
### Fixed
- **[2026-09-15]**: `agents/pm.md` — removed the 5-line `lifecycle:` frontmatter block (L0-only field, forbidden in L1 by `audit.ts`'s L1 pm.md check). Pre-existing defect left on main since #605; surfaced as a blocking FAIL during the co-hr promotion gate and cleared under that PR (single-root-PR pattern per #605 precedent). Restores ADR-0033 extends-pattern conformance; no other content touched.
### Removed
