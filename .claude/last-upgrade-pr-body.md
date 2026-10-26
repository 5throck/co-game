## Upgrade delivery

Auto-composed from `.claude/last-upgrade-delivery.json` at delivery time — this body describes exactly the merged content.

- Variant: co-game
- Template: 0.20.1 → 0.20.1
- Delivered: 37 file(s) at 2026-10-26T17:31:36.176Z

### Delivery footprint

- agents/ — 12 file(s)
- scripts/ — 10 file(s)
- skills/ — 3 file(s)
- .agents/ — 2 file(s)
- .claude/ — 2 file(s)
- .codex/ — 2 file(s)
- .gemini/ — 2 file(s)
- .hermes/ — 2 file(s)
- docs/ — 1 file(s)
- (root) — 1 file(s)

_Full inventory: `.claude/last-upgrade-delivery.json` (dev-sync Step 3.9 auto-E5 diff attribution)._

### ADR-0102 agent tier delivery

Agent frontmatter normalized to the scalar `tier:` form (ADR-0102) across delivered `agents/*.md`, with version bumps to match the 0.20.1 template tree. Also repaired malformed frontmatter in the scaffold-resolved `agents/i18n-specialist.md` (duplicate `lifecycle:` key broke the tier resolver). Unblocks the upgrade-project landing pipeline (upstream U-20261027-001).
