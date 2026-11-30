# Design: Shared Game-UI Token Baseline, designLint scanRoots Coverage, and Variant A11y Extension (PM Triage + Design Gate)

- **Spec ID**: 2026-12-01-game-ui-token-baseline-design
- **Date**: 2026-12-01
- **Status**: approved (PM triage + Design Gate ruling 2026-12-01; supersedes draft `2026-11-29-game-ui-token-baseline-design`; implementation dispatched via follow-on tickets)
- **Source**: manual (fleet dispatch `T-20261129-004`; context `Projects/co-design/memory/2026-11-28.md`)
- **Supersedes**: `2026-11-29-game-ui-token-baseline-design` (PR #86 draft — corrected on `scanRoots` coverage, glob behavior, test wiring, and Pac-Man a11y implementation gaps)
- **Related**: ADR-0065/0066/0068/0070/0074/0106, U-20261028-014, U-20261129-001, `docs/design-foundation.md`, `docs/design-tokens.template.css`, `projects/pacman/docs/ui-spec.md` §6, `src/ecs/arcade-puzzle-template.ts`, co-design precedents (`2026-09-27-component-token-layer-design`, `2026-11-29-state-tokens-and-contract-reconciliation-design`)

## 1. Problem (measured 2026-12-01)

Four shipped games (`projects/portal`, `projects/pacman`, `projects/donkey-kong`, `projects/bubble-bobble`) carry ungoverned DOM/HUD styling, zero active `design-lint` coverage over their source trees, disconnected test suites, and an accessibility spec confined to Pac-Man alone.

Direct audit of the checkout uncovered three defects that the prior 2026-11-29 draft (`2026-11-29-game-ui-token-baseline-design.md`, PR #86) missed or misstated:

### 1.1 `designLint.scanRoots` currently scans zero game code

- The delivered `docs/workspace-schema.json` still carries the dead default `["templates/co-design/playground/src"]`, and project-root `variant.json` has no `designLint` override block. `templates/co-game/variant.json` sets `designLint.scanRoots: ["src"]` (landed via U-20261129-001).
- Running `bun scripts/design-lint.ts` today reports `PASS token-usage (0 findings)` via `conventional-fallback` on `./src`, because `./src` contains only `src/ecs/ecs-core.ts` (217 lines) and `src/ecs/arcade-puzzle-template.ts` (125 lines) — zero CSS, zero HTML, and zero style literals.
- The 2026-11-29 draft §1.1/§3 erroneously claimed `scanRoots: ["src"]` scans all four `projects/*/src` trees. In fact `./projects/` is a sibling of `./src/`. Moreover, `scripts/helpers/design-lint-roots.ts` (`resolveDesignLintRoots`) tests `fs.existsSync(r)` verbatim with **no glob expansion** — writing `"projects/*/src"` literally fails `existsSync` and silently falls back to `./src`.
- Running `bun scripts/design-lint.ts --dir projects/portal/src --dir projects/donkey-kong/src --dir projects/bubble-bobble/src --dir projects/pacman/src --json` exposes **313 findings** (220 `hex-color`, 78 `raw-px-length`, 15 `color-function`) across 26 files:

| Project | Total findings | CSS findings (DOM chrome) | TS findings | Measured surface details |
|---|---:|---:|---:|---|
| `projects/portal/src` | 41 | 38 (`style.css`, 212 lines) | 3 (`games.ts`) | Pure DOM UI shell; 13 undeclared `:root` vars + 44 `var(--*)` uses; raw `#000`/`rgba()`/px; raw `filter: brightness(1.15)` hover; zero `:focus-visible`; 3 raw hex cabinet accents in `games.ts` (`#ffe600`, `#3ec6ff`, `#f33`) |
| `projects/donkey-kong/src` | 30 | 7 (`style.css`, 28 lines) | 23 (`assets/palette.ts` 21, `engine/Renderer.ts` 2) | Canvas shell + `.help` text bar; palette centralized in `palette.ts` |
| `projects/bubble-bobble/src` | 193 | 10 (`style.css`, 34 lines) | 183 (12 renderer/entity/engine files + 1 test file) | Canvas shell with bezel/shadow; `src/tests/SprintAEnhancements.test.ts` sits inside `src/` and is hit by lint |
| `projects/pacman/src` | 49 | 2 (`style.css`, 21 lines) | 47 (`ui/*.ts` 15, `renderers/*.ts` 23, `main.ts` 8, `config/constants.ts` 1) | Canvas shell; HUD/overlay screens draw text directly on canvas |
| **Total** | **313** | **57** | **256** | **60 DOM/UI chrome findings** (57 CSS + 3 portal TS) vs **253 canvas/test TS findings** |

### 1.2 `projects/*/tests` and root `tests/` are unwired from the fleet test runner

- `package.json` `"test"` still points to `"bun scripts/test-runner.ts integration"` (deprecated alias; `test-runner.ts` warns that the fleet standard is `"bun scripts/test-runner.ts all"`).
- No `test-suites.json` exists in `co-game`. Running `bun scripts/test-runner.ts all --dry-run` discovers only **3 files** (`scripts/tests/*.test.ts`).
- Completely skipped by `test-runner.ts all` (and therefore CI `unit-tests`):
  - Root `tests/`: 4 bun test files (`arcade-puzzle-template.test.ts`, `bundle-html.test.ts`, `ecs-core.test.ts`, `skill-lifecycle-audit-hub-scopes.test.ts`).
  - Per-game Vitest suites (`"test": "vitest run"`): `projects/pacman/tests/` (10 unit/integration + 1 e2e `level-clear.test.ts`), `projects/donkey-kong/tests/` (3 files), `projects/portal/tests/` (2 files), and `projects/bubble-bobble/src/tests/` (8 files — nested inside `src/`).
- Running `bun test` across the checkout executes **216 passing tests across 31 files (0 failures, 19,298 assertions)** in 294ms. Without `test-suites.json`, token-contract and a11y regression tests added under `tests/` or `projects/*/tests/` would never execute in CI.

### 1.3 Pac-Man a11y spec is isolated and only partially implemented

- `projects/pacman/docs/ui-spec.md` §6 is the sole game accessibility specification in `co-game` (`donkey-kong`, `bubble-bobble`, and `portal` have no `ui-spec.md`).
- §6 defines strong reusable rules: no color-only signaling, at least two redundant modalities per critical state, WCAG AA >= 4.5:1 text contrast, PSE-safe max flash rate (500ms on/off = 1Hz), keyboard-only navigation, a 10-row Multi-Modal Signaling Table (§6.2), color-independent Ghost Differentiation (§6.3), and §6.4 future enhancements (haptics, ARIA live regions, high-contrast toggle).
- Code verification across all four projects shows:
  1. `projects/pacman/docs/ui-spec.md` §7 Acceptance Criteria has 10/10 unchecked items.
  2. `grep` across `projects/*/src` and `projects/*/index.html` finds **zero** `aria-*`, `role=`, `tabindex`, `prefers-reduced-motion`, or `high-contrast` hooks.
  3. Pac-Man's `HUDRenderer.ts` does not render the §6.2 `"POWER"` HUD text indicator (only `1UP`, `HIGH SCORE`, `STAGE`, and lives icons).
  4. `projects/pacman/tests/e2e/level-clear.test.ts` tests dot/ghost mechanics only (zero a11y assertions).
  5. `projects/portal` interactive controls (`.game-card__play`, `.game-viewer__back`) lack `:focus-visible` outlines and rely on raw `filter: brightness(1.15)` hover.

## 2. Decision (PM Triage + Design Gate Rulings)

### 2.1 Shared game-UI token baseline (structure shared; zero values copied from `co-design`)

Adopt the workspace 3-layer token architecture (`docs/design-foundation.md` §5; `co-design` precedents `2026-09-27-component-token-layer-design` and `2026-11-29-state-tokens-and-contract-reconciliation-design`: Primitive -> Semantic -> Component, with `[data-theme]` overriding color/shadow only per DESIGN-R2) scoped strictly to **DOM chrome, portal UI, HUD bars, overlays, and focus/motion controls**. Canvas game-art palettes (sprites, tiles, maze walls, character art) stay per-game and out of token-baseline scope.

No visual token values are copied from `co-design` (foundation rule: architecture and lint contract are shared; color/font values are chosen per project).

**Required baseline token groups**:

| Layer | Token group | Required members | Contract / rationale |
|---|---|---|---|
| Primitive | `--game-color-*` | Neutrals (`bg`, `surface`, `raised`, `text`, `text-dim`, `black`) + game accent ramp + status hues (`success`, `warning`, `danger`) | Theme-neutral raw values; declared only inside `tokens.css` / `tokens.ts` |
| Primitive | `--game-space-*`, `--game-radius-*`, `--game-border-width-*` | `--game-space-1..5` (4/8/16/24/40px scale), `--game-radius-sm|md`, `--game-border-width-1|2` | Eliminates raw px literals in stylesheets and prevents focus-offset misuse |
| Primitive | `--game-font-*`, `--game-text-*` | `--game-font-arcade` (full fallback stack, e.g. `'Press Start 2P', 'Courier New', monospace` or `'Courier New', 'Consolas', monospace` — satisfies `design-lint` `fonts` sub-check) + 3 HUD text steps (`sm`, `md`, `lg`) | Enforces full fallback + terminating generic family |
| Primitive | `--game-duration-*` | `fast` (<=120ms), `base` (<=240ms), `slow` (<=400ms) | Feeds reduced-motion semantic mapping |
| Semantic | `--hud-*` surfaces & text | `--hud-bg`, `--hud-surface`, `--hud-surface-raised`, `--hud-fg`, `--hud-fg-muted`, `--hud-border`, `--hud-accent`, `--hud-accent-hover`, `--hud-accent-active` | Uses `color-mix()` state tokens instead of `filter: brightness(...)` (mirrors `co-design` 2026-11-29 ruling) |
| Semantic | `--hud-{danger,success,warning}-{bg,fg,border}` | Full bg/fg/border triplets | Prevents `token-role-misuse` (status fill/border tokens used as text color) |
| Semantic | `--focus-*`, `--motion-duration-*` | `--focus-ring-color`, `--focus-ring-width`, `--focus-ring-offset`; `--motion-duration-fast|base|slow` mapped to `0ms` inside `@media (prefers-reduced-motion: reduce)` | Keyboard visibility + reduced-motion compliance |
| Component | `--card-*`, `--btn-*`, `--viewer-*`, `--cabinet-*`, `--overlay-scrim` | Semantic-only `var(--*)` references (zero primitive refs, zero raw literals) | Governs portal cards/buttons/viewer bar, arcade cabinet bezels, and pause/game-over scrims |
| Theme | `[data-theme="high-contrast"]` | Overrides semantic color and shadow tokens only (DESIGN-R2 compliant) | Satisfies `design-lint` `themes` contract and Pac-Man §6.4 high-contrast requirement |

**Where tokens live**:

1. **Variant baseline scaffold**: `docs/design-tokens.game.template.css` documents the canonical 3-layer baseline grammar, `[data-theme="high-contrast"]` override block, and `@media (prefers-reduced-motion: reduce)` block.
2. **Per-game CSS token SSOT**: each game carries `projects/<game>/src/tokens.css` (imported before `style.css` in `index.html` or `src/main.ts`). Naming the file `tokens.css` keeps every game Vite bundle self-contained (`bun run build:games`) AND leverages `scripts/design-lint.ts` `EXCLUDED_FILES = {"tokens.json", "tokens.css", "tokens.ts"}` so token declarations never trigger raw-literal false positives while every consumer file (`style.css`, components) is strictly enforced.
3. **Per-game TS palette/HUD mirror**: games with canvas HUD text or centralized sprite palettes (`pacman`, `donkey-kong`, `bubble-bobble`) place canvas-art palette constants and HUD mirror constants in `projects/<game>/src/tokens.ts` (also auto-excluded by `EXCLUDED_FILES`) so canvas renderers import named constants instead of scattering raw hex literals across renderer files.

**Adoption order (staged per `design-token-adoption`)**:

1. **Wave 1 — `projects/portal` (first adopter)**: promote its 13 `:root` vars + 25 remaining raw CSS literals into `projects/portal/src/tokens.css`, replace `filter: brightness(1.15)` with semantic hover tokens, add `:focus-visible` rings on `.game-card__play` and `.game-viewer__back`, and map `games.ts`'s 3 cabinet accent hexes to CSS custom-property keys (`--cabinet-pacman`, `--cabinet-bubble-bobble`, `--cabinet-donkey-kong`).
2. **Wave 2 — arcade game shells (`pacman`, `donkey-kong`, `bubble-bobble`)**: create `projects/<game>/src/tokens.css` for the 19 combined CSS findings (2 + 7 + 10), consolidate canvas-art/HUD literals into `projects/<game>/src/tokens.ts` or mark verified sprite/tile art lines `// design-token-exempt: canvas-art-palette`, and relocate `projects/bubble-bobble/src/tests/` to `projects/bubble-bobble/tests/`.
3. **Future games**: scaffold `projects/<new-game>/src/tokens.css` from `docs/design-tokens.game.template.css` at Phase 3 (Design) and append `projects/<new-game>/src` to project-root `variant.json` `designLint.scanRoots`.

### 2.2 `designLint.scanRoots` configuration change

**Ruling**: configure concrete existing scan roots in **project-root `variant.json`** (precedence `variant.json > workspace-schema.json`, U-20261028-014) — do **not** hand-edit `docs/workspace-schema.json` (template-managed) and do **not** put `projects/<game>/src` paths into `templates/co-game/variant.json` (L2 template scaffold has no `projects/*` games).

Target `variant.json` block after Wave 2 completes:

```json
"designLint": {
  "enabled": true,
  "scanRoots": [
    "src",
    "projects/portal/src",
    "projects/donkey-kong/src",
    "projects/bubble-bobble/src",
    "projects/pacman/src"
  ],
  "allowlist": []
}
```

**Lockstep rollout rule**: because `design-lint.ts` scans both `.css` and `.ts` files inside `scanRoots`, expanding `scanRoots` before migrating a game's CSS/TS literals would fail `audit.ts` with up to 313 findings. Roll out in two atomic steps:

- Wave 1 PR adds `["src", "projects/portal/src"]` alongside portal's token migration (`design-lint` CLEAN across 2 roots).
- Wave 2 PR expands to all 5 concrete roots alongside the three arcade games' `tokens.css` / `tokens.ts` + canvas-art exemptions (`design-lint` CLEAN across 5 roots, `source: "configured"`).

Canvas-art literals in TS draw routines are NEVER migrated into CSS UI tokens; they either live in `projects/<game>/src/tokens.ts` (palette SSOT) or carry an inline `// design-token-exempt: canvas-art-palette` comment with reason.

### 2.3 A11y spec extension beyond Pac-Man

**Verdict: EXTEND.** Pac-Man's `ui-spec.md` §6 rules generalize cleanly to all arcade/puzzle games and the portal shell, while per-entity visual differentiation stays per-game.

1. **Variant-wide baseline template (`docs/ui-spec-a11y.template.md`)** — mandatory section for every `projects/<game>/docs/ui-spec.md`:
   - Multi-modal signaling: every critical state (hazard, power-up, damage/death, stage clear, pause, game over) requires >= 2 modalities (non-color visual cue + auditory/ARIA cue); zero color-only state.
   - Photosensitivity cap: max flash rate <= 2Hz (Pac-Man baseline 500ms on/off = 1Hz).
   - Text contrast: WCAG 2.1 AA >= 4.5:1 on all HUD/overlay/portal text (enforced via tokens on DOM chrome; manual checklist verification on canvas-composited scenes).
   - Keyboard-only playability + visible `:focus-visible` indicator on all DOM controls and predictable focus transfer into the game iframe/canvas.
   - `prefers-reduced-motion`: CSS transitions resolve to `0ms` via `--motion-duration-*`; canvas blink/flash loops check `matchMedia('(prefers-reduced-motion: reduce)')` and substitute steady high-contrast state indicators.
   - Screen-reader announcements: shared DOM ARIA live-region announcer (`role="status" aria-live="polite"` for score milestones, stage clear, pause; `aria-live="assertive"` for death/game over) plus `[data-theme="high-contrast"]` toggle on the portal/game wrapper.
2. **Shared engine signaling surface (`src/ecs/arcade-puzzle-template.ts`)**:
   - Add a lightweight typed `GameStateEventBus` emitting canonical game-state transitions (`score`, `power_active`, `damage`, `stage_clear`, `pause`, `game_over`) so HUD/audio/ARIA listeners subscribe without per-game ad-hoc wiring.
3. **Per-game scope boundary (not generalized)**:
   - Color-independent entity differentiation tables (e.g., Pac-Man §6.3 ghost roles, Bubble Bobble enemy silhouettes, Donkey Kong barrel/fireball animations) remain authored per game in `projects/<game>/docs/ui-spec.md`.
4. **Pac-Man parity & backfill**:
   - Close Pac-Man's own §6.2 `"POWER"` HUD text gap and §7 unchecked acceptance items before/alongside authoring `ui-spec.md` for `portal`, `donkey-kong`, and `bubble-bobble`.

### 2.4 Test-wiring prerequisite (`test-suites.json`)

Before implementing Waves 1–3, add an ADR-0106 `test-suites.json` at `co-game` root declaring:
- `root-unit` (`bun-test`, dir `tests`) covering `ecs-core`, `arcade-puzzle-template`, `bundle-html`, `skill-lifecycle-audit-hub-scopes`, and upcoming token/a11y unit tests;
- `games` (`workspace` or `bun-test` per project after relocating `projects/bubble-bobble/src/tests/` -> `projects/bubble-bobble/tests/`) covering all four `projects/*` suites;
- Update root `package.json` `"test"` and `"test:unit"` to `"bun scripts/test-runner.ts all"`.

## 3. Design-phase gate conformance

- (a) Patterns: arcade HUD/portal shell chrome codified; canvas game-art unaffected.
- (b) New tokens: baseline grammar approved here (values chosen per game at implementation; zero values copied from `co-design`).
- (c) Interaction standards: keyboard-only + `:focus-visible` + `prefers-reduced-motion` + ARIA live-region announcer + `[data-theme="high-contrast"]` ruled as variant baseline.
- (d) Icon vocabulary: unchanged (empty; game sprites stay canvas art).

## 4. Accessibility & Preview Verification (ADR-0070)

**Design-only PR (no rendered UI files changed here).** Preview verification (rendered portal + game shells across default and `[data-theme="high-contrast"]`, `prefers-reduced-motion: reduce`, keyboard tab traversal, and `bun scripts/design-lint.ts` CLEAN over configured roots) is mandatory on the Wave 1, Wave 2, and A11y follow-on implementation PRs.

## 5. Consequences

- Corrects the 2026-11-29 draft's false `scanRoots: ["src"]` coverage assumption before implementation begins, avoiding a silent-pass lint gate or an unplanned 313-finding CI break.
- Separates DOM UI chrome governance (strict CSS token SSOT) from canvas game art (`tokens.ts` / documented exemptions), preventing counterproductive tokenization of pixel-art renderers.
- Wires the 216 currently invisible tests into `test-runner.ts all` before adding token and a11y guards, closing the CI blind spot.
- Keeps L2 (`templates/co-game/variant.json`) and L3 (`Projects/co-game/variant.json`) boundaries clean — no template-side churn required.

## 6. Non-Goals

- No code, stylesheet, `variant.json`, or `test-suites.json` changes in this Design Gate PR (implementation is split into the 3 follow-on tickets below).
- No visual redesign of any game or migration of canvas sprite/tile art into CSS custom properties.
- No copying of token values from `co-design` or any sibling project.
- No edits to `docs/workspace-schema.json` or `templates/co-game/`.

## 7. Follow-On Implementation Tickets

1. **Ticket A (Test Wiring Prerequisite)**: Add `test-suites.json` (ADR-0106) wiring root `tests/` + all four `projects/*` suites, relocate `projects/bubble-bobble/src/tests/` -> `projects/bubble-bobble/tests/`, and update `package.json` `"test"` to `"bun scripts/test-runner.ts all"`.
2. **Ticket B (Token Baseline + `designLint.scanRoots`)**: Author `docs/design-tokens.game.template.css`, execute Wave 1 (`projects/portal` `tokens.css` + semantic hover/`:focus-visible` + `games.ts` cabinet token keys + `variant.json` `scanRoots: ["src", "projects/portal/src"]`) and Wave 2 (`pacman`, `donkey-kong`, `bubble-bobble` `tokens.css`/`tokens.ts` + canvas-art exemptions + expand `variant.json` `scanRoots` to all 5 concrete roots), plus token-layer unit tests and preview verification.
3. **Ticket C (Variant A11y Baseline Extension)**: Author `docs/ui-spec-a11y.template.md`, add `GameStateEventBus` to `src/ecs/arcade-puzzle-template.ts` with unit tests, add shared DOM ARIA live-region + `[data-theme="high-contrast"]` + `prefers-reduced-motion` helpers, close Pac-Man §6.2 `"POWER"` HUD gap and §7 acceptance criteria, and backfill `ui-spec.md` for `portal`, `donkey-kong`, and `bubble-bobble`.
