# Fleet Template Upgrade Delivery 2026-12-04 — Design

- **Status**: implemented (2026-12-04 — this delivery)
- **Date**: 2026-12-04
- **Related**: workspace-root design `docs/designs/2026-12-04-fleet-conflict-dispositions-design.md` (adjudicated dispositions, incl. the adopt-template grants this delivery applied), ticket T-20261203-002 (fleet upgrade wave, zero-conflict gate 16/16 met)
- **UI exemption**: template delivery only, no UI surface — exempt per ADR-0065/ADR-0070.

## Decision
Receive the workspace-root template advances (upgrade-project apply) with the adjudicated `adopt-template` dispositions. All delivered content was authored and spec'd upstream at the workspace root (specs 2026-12-03-* / 2026-12-04-*); this project authors no new behavior. Design-lint findings over pre-existing UI source are exempted via the sanctioned designLint.allowlist channel (documented in T-20261204-007/008/009); token adoption remains the tracked follow-up. Acceptance: dry-run zero-conflict across the 16-project fleet; project sync pipeline gates green at landing.
