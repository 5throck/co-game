# Skills Index — co-game

This directory contains variant-specific skills for the `co-game` template.

## Available Skills

| skill | version | status | owner | last_reviewed | removal-date | notes |
|-------|---------|--------|-------|---------------|--------------|-------|
| `arcade-physics` | 1.0.0 | active | pm | 2026-08-25 | — | Minimal Arcade-class physics on the ECS core: MovementSystem integration, gravity/damping, AABB collision response (backlog Low row) |
| `code-review` | 1.1.0 | active | pm | 2026-11-02 | — | Migrated to SSOT from `.claude/skills/`-only (no prior `skills/` entry) during a full skill-lifecycle audit |
| `refactoring` | 1.2.0 | active | pm | 2026-11-06 | — | Migrated to SSOT from `.claude/skills/`-only (no prior `skills/` entry) during a full skill-lifecycle audit |
| `test-driven-development` | 1.2.0 | active | pm | 2026-11-06 | — | Migrated to SSOT from `.claude/skills/`-only (no prior `skills/` entry) during a full skill-lifecycle audit |
| `sound-synth` | 1.0.0 | active | sound-designer | 2026-08-06 | — | Web Audio API / jsfxr procedural 8-bit retro sound effect generation rules |
| `accessibility-audit` | 1.1.2 | active | pm | 2026-11-27 | — | Promoted from co-design (L2-as-basis per ADR-0068 plan): automated WCAG 2.1 AA audits via axe-core |
| `agent-lifecycle-manager` | 1.4.0 | active | pm | 2026-11-06 | — | — |
| `api-documentation` | 1.0.2 | active | pm | 2026-07-19 | — | Promoted from co-work/co-safety duplicate copies — generic REST/GraphQL/SDK documentation generation, not domain-specific |
| `ci-triage` | 0.2.2 | active | pm | 2026-12-06 | — | CI failure triage and owner routing for scheduled health-check issues |
| `decision-record` | 1.2.0 | active | pm | 2026-11-27 | — | Delivered by template upgrade v0.6.0 (no SSOT index row) |
| `documentation-writing` | 1.0.3 | active | pm | 2026-07-19 | — | Promoted from co-work/co-safety duplicate copies — generic guide/manual/tutorial writing, not domain-specific |
| `evidence-ledger` | 1.2.0 | active | pm | 2026-11-27 | — | Delivered by template upgrade v0.6.0 (no SSOT index row) |
| `explain-me` | 1.0.1 | experimental | pm | 2026-08-03 | — | Single-file interactive HTML report generation. Inspired by beret21/reportme (MIT). Korean loanword data in references/loanword-refinements.json |
| `finishing-a-development-branch` | 1.1.1 | active | pm | 2026-11-27 | — | Workspace override — redirects branch completion to /sync (mirrored 2026-09-04 from .claude/skills) |
| `gateguard` | 1.0.2 | active | pm | 2026-08-01 | — | Pre-edit fact-forcing quality gate — investigate importers, schemas, scope constraints before editing (Hook-Prompt-Skill 3-layer enforcement) |
| `handbook` | 0.8.0 | active | pm | 2026-12-14 | — | Delivered by template upgrade v0.6.0 (no SSOT index row) |
| `handbook-sync-audit` | 1.0.5 | active | pm | 2026-08-29 | — | Delivered by template upgrade v0.6.0 (no SSOT index row) |
| `i18n-audit` | 1.0.2 | active | i18n-specialist | 2026-11-19 | — | Delivered by template upgrade v0.6.0 (no SSOT index row) |
| `i18n-formatting` | 1.0.1 | active | i18n-specialist | 2026-08-24 | — | Delivered by template upgrade v0.6.0 (no SSOT index row) |
| `i18n-layout` | 1.1.1 | active | i18n-specialist | 2026-11-06 | — | Delivered by template upgrade v0.6.0 (no SSOT index row) |
| `i18n-locale-config` | 1.0.1 | active | i18n-specialist | 2026-08-24 | — | Delivered by template upgrade v0.6.0 (no SSOT index row) |
| `meeting-facilitation` | 1.6.0 | active | pm | 2026-11-21 | — | Canonical meeting skill; `meeting` is a trigger alias, not a separate skill directory |
| `platform-command-lifecycle-manager` | 1.1.1 | active | pm | 2026-11-27 | — | Mirrored 2026-09-04 from .claude/skills |
| `platform-skill-lifecycle-manager` | 1.1.1 | active | pm | 2026-11-27 | — | Mirrored 2026-09-04 from .claude/skills |
| `project-review` | 1.3.5 | active | pm | 2026-12-05 | — | — |
| `research-analysis` | 1.0.2 | active | pm | 2026-07-19 | — | Promoted from co-work/co-safety duplicate copies — generic research synthesis and evidence gathering, not domain-specific |
| `script-lifecycle-manager` | 1.2.3 | active | pm | 2026-11-26 | — | — |
| `security-scan` | 1.3.0 | active | pm | 2026-11-04 | — | Reassigned from security-expert — not defined in templates/common/agents/ or any variant, caused orphan on every propagated variant |
| `skill-lifecycle-manager` | 1.5.2 | active | pm | 2026-11-27 | — | — |
| `source-command-commit-push-pr` | 1.0.3 | active | pm | — | — | Redirects commit+push+PR requests to /sync (mirrored 2026-09-04 from .claude/skills) |
| `standup-synthesizer` | 1.1.0 | active | pm | 2026-11-06 | — | Daily standup digest synthesizer aggregating commits, issues, PRs, and blockers |
| `sync` | 1.13.2 | active | automation-engineer | 2026-12-14 | — | Full project sync pipeline — lifecycle, audit, publish, commit, push, PR. Reassigned from lifecycle-manager — same orphan cause as security-scan |
| `team-builder` | 1.2.0 | active | pm | 2026-10-26 | — | — |
| `token-usage-lint` | 1.1.0 | active | pm | 2026-09-06 | — | Promoted from co-design: token SSOT compliance lint; delegates to scripts/design-lint.ts (L0+L1) |
| `translate` | 1.0.3 | active | pm | 2026-08-24 | — | — |
| `ui-ux-design-intelligence` | 1.0.1 | active | pm | 2026-09-06 | — | Promoted from co-design: component design, visual hierarchy, WCAG checklist; enabled by design-foundation |
| `update-bun-packages` | 1.3.1 | active | pm | 2026-09-09 | — | Owns Bun dependency updates and root/common/variant alignment via sync-template-deps.ts --apply |
| `zod-contract-gate` | 1.0.3 | active | contract-gate-engineer | 2026-11-12 | — | Defines Zod runtime schema validation patterns and contract safety rules |
| `design-foundation` | 1.2.0 | active | design-system-lead | 2026-12-16 | — | — |
| `service-design` | 1.1.0 | active | pm | 2026-09-27 | — | — |
| `delegate-to-hub` | 1.2.0 | active | pm | 2026-12-06 | — | — |
| `org-readiness-assessment` | 2.0.0 | active | pm | 2026-12-26 | — | — |


All other skills are inherited from `templates/common/skills/`. See the shared skills index for available platform-neutral skills.

## Adding Variant-Specific Skills

To add a co-game-specific skill:
1. Create a subdirectory: `templates/co-game/skills/<skill-name>/`
2. Add a `SKILL.md` with required frontmatter (`name`, `version`, `last_reviewed`)
3. Register the skill in this SKILLS.md and in `templates/co-game/variant.json skills[]`
4. Run `bun scripts/validate-templates.ts` to verify compliance
