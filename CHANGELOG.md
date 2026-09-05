# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased] 2026-09-01

- docs: design-foundation.md §2b — design process pipeline (principles→tokens→style guide→icons→components→patterns→screens) and design-phase gate; style-neutral (ADR-0066)
- docs/_templates: design-review-checklist-template.md added
- skills: k-dart 2.0.0 → 2.1.0 — corp_code fallback chain with company.json cross-validation, financial account normalization + summation integrity checks, CFS→BFS fallback, disclosure search presets, shareholder signal, source-document text extraction, shared fetch gate (concurrency/backoff/daily budget)

## [Unreleased] 2026-09-05

### Added
- `projects/portal/` — arcade portal: game cards for all registered games, per-game high scores via the `<game-id>-highscore` localStorage convention, fullscreen iframe launcher with keyboard-focus handoff, recent-play ordering, `bun run build:games` bundle pipeline; registry-consistency and score-adapter tests
- `projects/donkey-kong/` — classic Donkey Kong (1981) clone: 4 arcade stages (25m girders / 50m elevators / 75m slopes+lifts / 100m rooftop) with round-based difficulty scaling, oil drum fire spawn, arcade skip-bonus ladder (100→300→500→700→800), lightning finale, hammer, procedural Web Audio SFX, hand-redrawn pixel sprites; 28 vitest tests
- `projects/bubble-bobble/` — arcade fidelity pass: 100-round progression with per-cycle difficulty, Mighta rock-throwing, Blubbor (INVADER) enemy, two-player co-op (Bob, F/H/T/G), wall cling + wall jump, jump-on-bubble bounce, Skel-Monsta hurry-up chaser; random special-bubble spawn removed (14 new tests)

### Changed
- `projects/pacman/` — arcade-fidelity pass: maze replaced with ROM-accurate 28×31 layout (240 dots + 4 pellets), Cruise Elroy mode for Blinky (80%/85% tiers), per-level ghost speed tables wired (previously dead code), arcade fright-duration table, fruit progression bands, READY! stage-start freeze, arcade ghost-house release rules (personal counters + post-death global counter 7/17/32); relative vite base for portal embedding
- `projects/bubble-bobble/` — fruit values corrected to arcade values; high-score persistence added under `bubble-bobble-highscore`
- `docs/co-game.context.md` — folder structure registered for portal and donkey-kong

## [Unreleased]

### Added
- `k-kosis` skill (Korean Statistical Information Service / KOSIS OpenAPI) — promoted from `co-pitch/skills/k-kosis`, registered in `skills/SKILLS.md` (scope: common, l2_propagate).

### Changed
### Fixed
- `agents/pm.md` — removed the 5-line `lifecycle:` frontmatter block (L0-only field, forbidden in L1 by `audit.ts`'s L1 pm.md check). Pre-existing defect left on main since #605; surfaced as a blocking FAIL during the co-hr promotion gate and cleared under that PR (single-root-PR pattern per #605 precedent). Restores ADR-0033 extends-pattern conformance; no other content touched.
### Removed
