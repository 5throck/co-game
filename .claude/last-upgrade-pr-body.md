## Upgrade delivery

Auto-composed from `.claude/last-upgrade-delivery.json` at delivery time — this body describes exactly the merged content.

- Variant: co-game
- Template: 0.32.2 → 0.32.2
- Delivered: 36 file(s) at 2026-12-05T09:10:52.689Z

### Delivery footprint

- scripts/ — 27 file(s)
- skills/ — 2 file(s)
- .agents/ — 1 file(s)
- .claude/ — 1 file(s)
- .codex/ — 1 file(s)
- .gemini/ — 1 file(s)
- .hermes/ — 1 file(s)
- docs/ — 1 file(s)
- (root) — 1 file(s)

### Decisions

- INFO: 159 / WARN: 103 / ERROR: 8

**Unresolved ERROR dispositions** (CONFLICT/TOMBSTONED: delivery skipped, project copy preserved; BEHAVIOR_REGRESSION: delivered, new sibling-test failure):
- `projects/pacman/bun.lock` (VARIANT ASSET DIRS) — project-evolved since the last delivery AND template changed — CONFLICT disposition: delivery SKIPPED, project copy preserved
- `projects/pacman/package.json` (VARIANT ASSET DIRS) — project-evolved since the last delivery AND template changed — CONFLICT disposition: delivery SKIPPED, project copy preserved
- `projects/portal/bun.lock` (VARIANT ASSET DIRS) — project-evolved since the last delivery AND template changed — CONFLICT disposition: delivery SKIPPED, project copy preserved
- `projects/portal/package.json` (VARIANT ASSET DIRS) — project-evolved since the last delivery AND template changed — CONFLICT disposition: delivery SKIPPED, project copy preserved
- `projects/bubble-bobble/bun.lock` (VARIANT ASSET DIRS) — project-evolved since the last delivery AND template changed — CONFLICT disposition: delivery SKIPPED, project copy preserved
- `projects/bubble-bobble/package.json` (VARIANT ASSET DIRS) — project-evolved since the last delivery AND template changed — CONFLICT disposition: delivery SKIPPED, project copy preserved
- `projects/donkey-kong/bun.lock` (VARIANT ASSET DIRS) — project-evolved since the last delivery AND template changed — CONFLICT disposition: delivery SKIPPED, project copy preserved
- `projects/donkey-kong/package.json` (VARIANT ASSET DIRS) — project-evolved since the last delivery AND template changed — CONFLICT disposition: delivery SKIPPED, project copy preserved

_Full inventory: `.claude/last-upgrade-delivery.json` (dev-sync Step 3.9 auto-E5 diff attribution; ERROR dispositions block auto-E5 until resolved)._
