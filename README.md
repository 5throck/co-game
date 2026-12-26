---
sync_version: 1
content_hash: 705eb52e812431f1e7c0215784f6962295edf934a3e90082d696795ed60bc8d5
---

# co-game

> **Language**: **English** · [한국어](README_ko.md)
> **Status**: ✅ Stable — v1.0.0
> Game development variant for HTML5 Canvas games using Vanilla TypeScript. Specialized agents for game design, arcade/puzzle genres, visual art, sound, engine implementation, debugging, and testing, plus architecture planning, security monitoring, and tech-stack setup.

## Overview

Game development variant for HTML5 Canvas games using Vanilla TypeScript. Specialized agents for game design, arcade/puzzle genres, visual art, sound, engine implementation, debugging, and testing, plus architecture planning, security monitoring, and tech-stack setup. See docs/context.md for full architecture and standards.

## What's New (2026-11)

- **Game-UI token baseline + a11y extension proposal** (2026-11-29) — variant-level game-UI token baseline (hud.color/hud.size/motion.duration/focus groups) with portal as first adopter and a pacman-derived a11y checklist template; proposal only, no game or visual change yet.
- **Dev spine re-derived from co-develop hub canonicals** (2026-11-02) — `architect` / `test-runner` agents to v1.2.0; `code-review`, `refactoring`, `test-driven-development` skills to v1.1.0.
- **Template syncs**: v0.31.0 (2026-11-27, 34 files), v0.30.0 (2026-11-18, 270 files), v0.27.0 (2026-11-01, 25 files).

## Quick Start

This is a stable variant of the workspace template. It inherits from `templates/common` and includes variant-specific customizations.

### For Claude Code users:

See `CLAUDE.md` for detailed instructions.

### For Gemini CLI users:

See `GEMINI.md` for detailed instructions.

## Team Mission

**Mission:** Game development variant for HTML5 Canvas games using Vanilla TypeScript. Specialized agents for game design, arcade/puzzle genres, visual art, sound, engine implementation, debugging, and testing, plus architecture planning, security monitoring, and tech-stack setup.

## Meet the AI Team

Your partners consist of specialized agents, each with a distinct role. The **Project Manager (PM)** is your single point of entry—they orchestrate the rest of the team.

| Agent | Role | Tier | Model |
|-------|------|------|-------|
| **PM** | Project Manager — workflow orchestration, dispatch, quality gates | high | inherit |
| **architect** | Design agent — produces implementation plans and technical specs. | high | inherit |
| **game-designer** | Universal game design agent — core loop, difficulty curves, rewards. | high | inherit |
| **arcade-designer** | Arcade specialist — entity AI, wave/stage systems, scoring, items. | high | inherit |
| **puzzle-designer** | Puzzle/board specialist — matching logic, turn systems, difficulty. | high | inherit |
| **designer** | UI/UX design agent — wireframes, component specs, design tokens. | medium | inherit |
| **game-developer** | Game implementation — Canvas engine, game loop, collision, entities. | low | inherit |
| **visual-artist** | Visual asset specs — sprites, animation frames, tile/board visuals. | medium | inherit |
| **sound-designer** | Procedural audio design — SFX, BGM loops, Web Audio effect chains. | medium | inherit |
| **game-debugger** | Game debugger — root-causes bugs, proposes fixes, repro tests. | medium | inherit |
| **test-runner** | QA and verification — runs tests, validates acceptance criteria. | medium | inherit |
| **security-monitor** | Security monitor — scans vulnerabilities, advisories, secret leaks. | medium | inherit |
| **stack-setup** | Stack setup — environment config, build setup, stack recovery. | low | inherit |

Additional delivered definitions in `agents/`: `automation-engineer`, `contract-gate-engineer`, `design-system-lead`, `i18n-specialist`.

## Game Projects & Engine Core

Four playable game projects live under `projects/`, each a standalone Vite + Vanilla TypeScript app:

| Project | Genre | Tests |
|---------|-------|-------|
| `projects/pacman` | Arcade maze chase | vitest suite (unit/integration specs: ghost house release, mode reversal, Elroy speed, plus `tests/e2e/`) |
| `projects/donkey-kong` | Platform arcade | vitest suite (3 spec files) |
| `projects/portal` | Puzzle portal mechanics | vitest suite (2 spec files) |
| `projects/bubble-bobble` | Bubble shooter arcade | no tests yet |

The shared zero-dependency ECS engine core lives in `src/ecs/` (`ecs-core.ts`, `arcade-puzzle-template.ts`) — physics, game loop system order, and AABB collision are built on it (see the `arcade-physics` skill).

## Capabilities — Skills Inventory

42 registered skills (`skills/SKILLS.md`). Grouped by capability, one line each:

### Game Domain

| Skill | What it does |
|-------|--------------|
| `arcade-physics` | Minimal 2D arcade physics over the ECS core — velocity, gravity, damping, AABB collision |
| `sound-synth` | Procedural 8-bit retro SFX/audio synthesis rules (Web Audio API + jsfxr specs) |

### Development & Quality

| Skill | What it does |
|-------|--------------|
| `code-review` | Correctness/maintainability/security-focused reviews |
| `refactoring` | Behavior-preserving structure improvements |
| `test-driven-development` | Red-green-refactor TDD workflow |
| `ci-triage` | Deterministic repro → root-cause fix for CI/audit failures |
| `gateguard` | Pre-edit fact-forcing gate (hook → prompt → skill) |
| `zod-contract-gate` | Zod runtime-validation patterns for contract safety |
| `graft` | Repo context-graph usage before grepping or reading sources |
| `accessibility-audit` | WCAG 2.1 AA evaluation rules and axe-core remediation |

### Design & UX

| Skill | What it does |
|-------|--------------|
| `design-foundation` | Project-specific design system and 3-layer token derivation |
| `ui-ux-design-intelligence` | Design systems, component design, visual hierarchy |
| `token-usage-lint` | Flags hardcoded design values bypassing the tokens SSOT |
| `service-design` | Journeys, blueprints, operational process design |

### Documentation & i18n

| Skill | What it does |
|-------|--------------|
| `documentation-writing` | Guides and documentation for mixed audiences |
| `api-documentation` | REST/GraphQL/SDK documentation generation |
| `handbook` | Searchable themed handbook sites (H-Stage/M-Stage) |
| `handbook-sync-audit` | Handbook drift and language-parity audit |
| `explain-me` | Single-file interactive HTML report generation |
| `translate` | README/documentation translation helper |
| `i18n-audit` | Locale parity, glossary adherence, drift reporting |
| `i18n-formatting` | Locale-specific date/number/currency/unit formatting |
| `i18n-layout` | Encoding, RTL/bidi, script-specific font guidance |
| `i18n-locale-config` | BCP 47 locales, collation, timezone, region matrix |

### Research & Governance

| Skill | What it does |
|-------|--------------|
| `research-analysis` | Systematic research and evidence-based analysis |
| `decision-record` | Gate rulings as durable `docs/decisions/DEC-*` files |
| `evidence-ledger` | Claim-to-source evidence ledger (ADR-0061) |
| `project-review` | Validator baseline + parallel specialist review report |
| `meeting-facilitation` | Structured multi-agent meetings (successor to retired `/meeting`) |
| `standup-synthesizer` | Daily standup digest from commits, issues, PRs, tickets |
| `delegate-to-hub` | Delegation tickets to a domain hub with gate enforcement |
| `team-builder` | Interview → benchmark → proposal for new agent teams |

### Lifecycle & Operations

| Skill | What it does |
|-------|--------------|
| `sync` | Full sync pipeline — lifecycle, audit, publish, commit, push, PR |
| `finishing-a-development-branch` | Redirects branch completion into `/sync` gates |
| `source-command-commit-push-pr` | Redirects commit+push+PR requests to `/sync` |
| `agent-lifecycle-manager` | Agent hire/fire with skill packages |
| `skill-lifecycle-manager` | Skill creation/validation/deprecation |
| `script-lifecycle-manager` | Script versioning in the `SCRIPTS.md` registry |
| `platform-command-lifecycle-manager` | `.claude`/`.gemini` command parity and propagation |
| `platform-skill-lifecycle-manager` | `.claude`/`.gemini` skill versioning and propagation |
| `security-scan` | Static analysis, gitleaks secrets, `bun audit` vulnerabilities |
| `update-bun-packages` | Bun dependency updates with lockfile consistency |

## How to Collaborate

Working with us is structured to maximize quality and prevent collisions. Here is our standard workflow:

### A. The PM Gateway

Always start your requests by talking to the **PM**. Do not invoke specialist agents directly. The PM will analyze your request and bring in the right experts.

### B. Standard Workflow Phases

1. **Team Assembly:** The PM creates specialized agents/skills if required.
2. **Triage:** The PM classifies the request; dispatches read-only agents in parallel.
3. **Analysis:** The PM synthesizes findings into requirements + acceptance criteria.
4. **Design:** An architect produces an implementation plan + ADR.
5. **Implementation:** Specialists implement; the PM loops up to 3× on failures.
6. **Finalization:** The PM logs decisions; runs `/sync`; opens a PR.

### C. Available Commands

Our daily operations are driven by slash commands (registered as Skills by Claude Code and Gemini CLI):

- `/sync "feat: ..."` — Full pipeline: memlog → changelog → audit → commit → PR.
- `/changelog "..."` — Add an entry to `CHANGELOG.md`.
- `/memlog "summary"` — Append a summary to today's session log.
- `meeting-facilitation` — Run a structured, inline multi-agent discussion (skill; the legacy `/meeting` slash command is retired).

## Automation & Scripts

Scripts are Bun/TypeScript, registered in `scripts/SCRIPTS.md`. Common entry points (`bun run <alias>`):

- `bun run audit` — workspace audit gate (`scripts/audit.ts`).
- `bun run dev-sync` — the single mandatory commit/push/PR pathway (`scripts/dev-sync.ts`).
- `bun run qa-gate` — quality-gate battery before landing.
- `bun run test` / `test:unit` / `test:e2e` / `test:full` — template-infrastructure suites via `scripts/test-runner.ts`.
- `bun run agent:create|agent:list|agent:delete|agent:verify` — agent roster management.
- `scripts/audit-variant.ts` — variant-local guard (declared in `variant.json` `script_manifest`).
- Per-game suites run with `bun run test` (vitest) inside each `projects/<game>/`.

## Testing & CI

- **Game projects**: vitest suites per game (see the Game Projects table above).
- **Repo infrastructure**: `bun scripts/test-runner.ts` (unit / integration / scenarios).
- **CI** (`.github/workflows/ci.yml`): **Documentation Audit**, **Dependency Audit** (vulnerability scan + external-dependency manifest gate), **Secret Scan** (gitleaks), **Unit Tests** (multi-OS matrix). Manual full runs via `workflow_dispatch`.

## Documentation Map

| Path | Contents |
|------|----------|
| `docs/context.md` / `docs/co-game.context.md` | Architecture SSOT — stack, workflow, agent system |
| `docs/phase-definitions.md` | Workflow phase definitions |
| `docs/scene-management.md` | Scene management spec |
| `docs/handoff-spec.md` / `docs/handoff-spec_ko.md` | Handoff spec (EN/KO pair) |
| `docs/security.md` | Security policies and reporting |
| `docs/designs/`, `docs/decisions/`, `docs/specs/`, `docs/governance/` | Design docs, decision records, spec registry, governance |
| `docs/VERSION_MANIFEST.md` | Skill/script version registry |

## Variant Type

**Type**: game

This variant focuses on HTML5 Canvas game development using Vanilla TypeScript with genre-specialized design agents.

> **✅ Stable variant** — ready for production use.

Promoted from beta on 2026-08-12. See `variant.json` for lifecycle history.

---

*Last Updated: 2026-12-27*

<!-- COMMON-DISCLAIMER:START sha256=e6f3ca246d9f -->
### Responsibility and Disclaimer

The workspace template used here is a tool. Its outputs support decisions. They are not professional advice.

The individual or company that adopts the template is responsible for:

- how the template and its outputs are used
- how data is collected, stored, processed and shared
- compliance with applicable laws and regulations
- the permits and licenses that its activities need
- every decision made with or without its outputs

Warranty and liability terms are in the LICENSE file.
<!-- COMMON-DISCLAIMER:END -->
