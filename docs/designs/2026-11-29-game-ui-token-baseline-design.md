# Design: Shared Game-UI Token Baseline + designLint scanRoots + A11y Extension (Proposal)

- **Date**: 2026-11-29
- **Status**: superseded (by `2026-12-01-game-ui-token-baseline-design` — PM triage + Design Gate ruling 2026-12-01 corrected `scanRoots` coverage, glob behavior, test wiring, and Pac-Man a11y gaps)
- **Decision**: pending owner/PM review
- **Dispatch**: T-20261129-004 (fleet design scan 2026-11-28 follow-up; context Projects/co-design/memory/2026-11-28.md, upstream U-20261129-001)
- **Related**: `design-foundation` / `token-usage-lint` / `accessibility-audit` skills (workspace common), `docs/design-foundation.md`, `docs/design-tokens.template.css`, pacman a11y spec (`projects/pacman/docs/ui-spec.md` §6), shared engine (`src/ecs/`)

## 1. Current State (verified 2026-11-29)

### 1.1 designLint scanRoots — delivered template-side; no project action needed

U-20261129-001 (merged on workspace origin/main 2026-11-29) landed: common
`docs/workspace-schema.json` `designLint.scanRoots: []` (honest fleet default)
plus a **co-game `variant.json` `designLint` block with `scanRoots: ["src"]`**.
Verification in this checkout:

- The project's delivered `docs/workspace-schema.json` still carries the old
  dead configured default (`templates/co-design/playground/src`) — the U-001
  delivery reaches this repo on the **next upgrade wave**; do not hand-edit it
  now (would create a delivery conflict with the incoming template state).
- Meanwhile the delivered `scripts/helpers/design-lint-roots.ts` v1.1.0
  (template 0.30.0 wave, commit `0d94056`) already resolves per-checkout:
  configured roots that do not exist are discarded and the conventional
  fallback (`./playground/src`, `./src`) applies — `./src` exists here, so
  **the gate already scans `src/` today, labeled `conventional-fallback`**.
  Next wave the same roots become `configured` via the variant.json block.
  No duplication of U-001 is required or performed.

### 1.2 Game-UI surfaces and informal token layers

| Project | DOM/CSS surface | Raw literals | Informal var layer |
|---|---|---|---|
| `projects/portal` | `src/style.css` 212 lines | 8 unique hex, 26 px | **44 `var(--…)` uses** (undeclared `:root` layer) |
| `projects/donkey-kong` | `src/style.css` 28 lines | 3 unique hex, 4 px | none |
| `projects/bubble-bobble` | `src/style.css` 34 lines | 3 unique hex, 5 px | none |
| `projects/pacman` | `src/style.css` 21 lines | 1 unique hex | none |

All four `index.html` files are vite shells (zero inline styles); game
visuals are canvas-rendered, so the CSS surface is HUD/menu/overlay only.
Shared engine: `src/ecs/ecs-core.ts` (217 lines) + `arcade-puzzle-template.ts`
(125 lines) — no theming or accessibility surface today. Per-game docs:
only pacman ships a `ui-spec.md`; its §6 is the fleet's only game a11y spec.

## 2. Shared Game-UI Token Baseline (proposal)

A **baseline token set for game HUDs/menus**, derived per the
`design-foundation` procedure (project-local values; canvas game-art palettes
stay project-specific and out of scope):

| Group | Suggested baseline members | Rationale |
|---|---|---|
| `hud.color.*` | `bg`, `panel`, `text`, `text-muted`, `accent`, `danger`, `success` | every game HUD needs state + chrome colors; RAG-style status naming (as in harness UIs) maps cleanly to game states |
| `hud.size.*` | `font-scale` steps, `spacing` scale, `radius` | HUD legibility at gameplay distance; keep the set tiny (3 font steps, 3 spacings) |
| `motion.duration.*` | `fast` (≤120ms), `base` (≤240ms), `slow` (≤400ms) + a `reduced-motion` mapping | menu/overlay transitions; the reduced-motion mapping is the hook for the a11y extension (§4) |
| `focus.*` | focus-ring color + width | keyboard navigation visibility (a11y §4) |

**Where it lives**: a variant-level scaffold
`docs/design-tokens.game.template.css` (or the existing
`docs/design-tokens.template.css` consumed per project) copied into each
`projects/<game>/src/tokens.css` at adoption time, imported before each
`style.css`. Values are chosen per game from the baseline groups — the
baseline fixes *structure and group names*, not visual values (Foundation ≠
Design System; §3 of `docs/design-foundation.md`).

**Relation to the workspace family and co-design**: this project consumes the
same three-skill family (`design-foundation` procedure, `token-usage-lint`
detection, staged `design-token-adoption` retrofit). **No token values are
imported from co-design** — co-design's `tokens.json` is that project's SSOT
and the family's explicit rule forbids copying values across projects; what
is shared is the architecture (primitive → semantic ← theme → component) and
the gate. If a game-flavored scaffold is ever promoted template-side, it
belongs in `templates/co-game/` as scaffold defaults, decided in a separate
workspace-side ticket — out of scope here.

**Effort class**: Small-Medium (four tiny stylesheets + one scaffold doc;
portal's existing 44-var layer is promoted verbatim as the first adopter).

## 3. designLint Coverage of Game-Specific Patterns

- **Covers today**: raw hex/px/rgba in `src/**` CSS and HTML (HUD chrome) —
  with scanRoots `["src"]` (fallback today, configured next wave) the gate
  scans all four `projects/*/src` trees plus the shared `src/ecs` tree in one
  pass; allowlist entries exempt documented literals (sprite-palette
  constants, canvas-art colors).
- **Extension point (note, not in this cycle)**: canvas-drawn colors live as
  string literals in TypeScript render code (`ctx.fillStyle = "#…"`). The
  lint engine scans text files, so adding TS paths to `scanRoots` is
  mechanically possible; treat canvas-art palettes as allowlisted constants
  with a documented reason rather than migrating them — game art is not UI
  chrome.
- **Not coverable**: visual contrast of canvas-composited scenes (sprites,
  parallax layers) — remains a manual `accessibility-audit` checklist item
  per game (§4).

## 4. A11y Extension Beyond Pacman

The pacman `ui-spec.md` §6 is the only game a11y spec in the variant. Its
requirements generalize well; the extension promotes them from
pacman-private to variant baseline:

1. **Variant baseline checklist** (add to a shared ui-spec template section,
   consumed by every `projects/<game>/docs/ui-spec.md`):
   - no color-only signaling — every game state carries a non-color cue
     (shape/flash/icon) (pacman §6.1);
   - WCAG AA minimum 4.5:1 text contrast for all HUD text (§6.2);
   - keyboard-only playability (§6.2) — the existing games are already
     keyboard-first, so this is documentation, not rework;
   - color-independent entity differentiation (§6.3 pattern: non-color
     identifier + position/behavior bias);
   - ARIA live announcements for score/state transitions and a
     high-contrast toggle (§7 items);
   - `prefers-reduced-motion` respected via the §2 `motion.duration` mapping.
2. **Mechanism in the shared engine**: `src/ecs/arcade-puzzle-template.ts`
   gains a state-signaling event surface (emit state-change events that a
   game's HUD layer maps to visual/auditory cues), so the checklist is
   satisfiable by construction rather than per-game improvisation.
   Effort: Small (the template is 125 lines).
3. **Scope verdict**: the §6 requirements generalize to all four current
   projects without game-specific rework; the only genuinely game-specific
   part is per-entity differentiation tables (per-game docs, per-game
   authored). Recommended landing order: checklist template + ECS event
   surface first, per-game ui-spec backfill (donkey-kong, portal,
   bubble-bobble currently have no ui-spec at all) in the following cycle.

## 5. Non-Goals

- No visual changes to any game; no canvas-art palette migration.
- No template-side (workspace) edits from this project — the variant.json
  designLint block already landed via U-001 and arrives by upgrade.
- No value copying from co-design or any sibling project.

## 6. Acceptance (future implementation cycle)

- `docs/design-tokens.game.template.css` (or equivalent) exists; portal
  adopted as first adopter with its 44 vars promoted verbatim; each
  `projects/<game>` declares its token SSOT file; designLint verdict is
  `scan` with `configured` roots after the next upgrade wave and an
  adjudicated allowlist; a11y checklist template lands and the ECS event
  surface is merged with tests.
