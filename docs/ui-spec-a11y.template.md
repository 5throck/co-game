# Game UI Accessibility Baseline Template (`ui-spec-a11y.template.md`)

> **Spec**: `docs/designs/2026-12-01-game-ui-token-baseline-design.md` (§2.3)
> **Scope**: Mandatory accessibility section for every `projects/<game>/docs/ui-spec.md` in `co-game`. Per-entity visual differentiation tables remain authored per game.

## 1. Multi-Modal Signaling (Zero Color-Only State)

Every critical game state MUST provide **at least two redundant modalities** (non-color visual cue + auditory or ARIA cue). Color alone MUST NOT be the sole indicator of hazard, power-up, damage/death, stage clear, pause, or game over.

| State | Visual Cue (Non-Color) | Audio / ARIA Cue |
|---|---|---|
| `score` | Numeric HUD counter update | Pickup SFX + polite ARIA milestone (`role="status" aria-live="polite"`) |
| `power_active` | HUD text badge (e.g., `"POWER"`) + sprite silhouette/animation change | Power-up SFX + polite ARIA announcement |
| `damage` | Hit-stop / death animation + life icon decrement | Damage/death SFX + assertive ARIA (`aria-live="assertive"`) |
| `stage_clear` | Centered `"STAGE CLEAR!"` banner | Fanfare SFX + polite ARIA announcement |
| `pause` | Centered `"PAUSED"` overlay scrim | Pause chime + polite ARIA announcement |
| `game_over` | Centered `"GAME OVER"` banner + final score | Game-over jingle + assertive ARIA announcement |

## 2. Photosensitivity Safety (PSE)

- Maximum flash / blink rate: **<= 2 Hz** (Pac-Man baseline: 500 ms on / 500 ms off = 1 Hz).
- Under `@media (prefers-reduced-motion: reduce)`, CSS transitions resolve to `0ms` via `--motion-duration-*`, and canvas blink/flash loops MUST check `prefersReducedMotion()` and substitute a steady high-contrast state indicator.

## 3. Contrast & High-Contrast Theme

- All HUD, overlay, and portal text MUST meet **WCAG 2.1 AA >= 4.5:1** contrast against its background.
- DOM chrome MUST support `[data-theme="high-contrast"]` (overriding semantic color and shadow tokens only per DESIGN-R2).

## 4. Keyboard Navigation & Focus

- Full keyboard-only playability (no pointer-only controls).
- All interactive DOM controls (`.game-card__play`, `.game-viewer__back`, canvas focus target) MUST display a visible `:focus-visible` ring using `--focus-ring-width`, `--focus-ring-color`, and `--focus-ring-offset`.
- Launching a game from the portal MUST transfer focus predictably into the game viewer/canvas.

## 5. Screen-Reader Announcements & Shared Event Bus

- Games emit canonical transitions (`score`, `power_active`, `damage`, `stage_clear`, `pause`, `game_over`) through `GameStateEventBus` (`src/ecs/arcade-puzzle-template.ts`).
- DOM shells mount a visually hidden live region (`role="status" aria-live="polite"`) wired via `createAriaLiveAnnouncer()`.

## 6. Per-Game Entity Differentiation (Author Per Game)

> Replace this section in `projects/<game>/docs/ui-spec.md` with a color-independent silhouette/animation/behavior table for that game's entities.
