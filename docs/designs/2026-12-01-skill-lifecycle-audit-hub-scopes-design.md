# Design: Accept Hub-Consumed Scopes in skill-lifecycle-audit

- **Spec ID**: `2026-12-01-skill-lifecycle-audit-hub-scopes-design`
- **Date**: 2026-12-01
- **Author**: Automation Engineer (Nightly STEP F, T-20261201-011)
- **Status**: implemented
- **Related**: `T-20261201-011`

## 0. Conclusion

`scripts/skill-lifecycle-audit.ts` v1.15.0 rejected hub-consumed skill scopes such as `scope: co-develop` on `test-driven-development` and `refactoring` in `co-game`, emitting 2 false-positive WARNs with a trailing empty pipe in the allowed-scope list when `templates/` is absent in project checkouts. v1.16.0 resolves hub-consumed scopes from `variant.json` (`hub.consumes`) and `docs/workspace-schema.json` (`hub_topology.entries` consumers/verticals matching the current variant) and deduplicates/filters the allowed-scope list when formatting warnings.

## 1. Accessibility & Preview Exemption

Pure CLI audit validator maintenance — no UI surface; ADR-0065/ADR-0070 are not applicable.

## 2. Verification

- `bun scripts/skill-lifecycle-audit.ts` — 0 errors, 0 scope warnings on `test-driven-development` / `refactoring`.
- `bun test tests/skill-lifecycle-audit-hub-scopes.test.ts` — pass.
- `bun scripts/audit.ts` and `dev-sync.ts` pipeline — pass.
