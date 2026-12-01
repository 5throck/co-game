# Arcade Portal UI & Accessibility Specification

> **Baseline**: `docs/ui-spec-a11y.template.md` · **Tokens**: `projects/portal/src/tokens.css`

## 1. Layout & Controls

- Header (`.portal-header`), game cabinet grid (`.game-grid`), high-score board (`.score-board`), and full-screen game viewer (`.game-viewer`).
- Interactive controls: `.game-card__play` buttons and `.game-viewer__back` button.

## 2. Accessibility Baseline

- **Contrast**: WCAG 2.1 AA >= 4.5:1 via semantic `--hud-*` tokens; `[data-theme="high-contrast"]` supported.
- **Keyboard & Focus**: All cards and viewer controls are keyboard-reachable with visible `:focus-visible` outlines (`--focus-ring-width`, `--focus-ring-color`, `--focus-ring-offset`).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` resolves `--motion-duration-*` to `0ms`.
- **ARIA Live Region**: `#a11y-announcer` (`role="status" aria-live="polite"`) announces view transitions and score updates.

## 3. Per-Cabinet Differentiation

| Cabinet | Text Label | Accent Token | Distinguishing Metadata |
|---|---|---|---|
| Pac-Man | `PAC-MAN` | `--cabinet-pacman` | 1980 · Maze chase description |
| Bubble Bobble | `BUBBLE BOBBLE` | `--cabinet-bubble-bobble` | 1986 · Bubble trap description |
| Donkey Kong | `DONKEY KONG` | `--cabinet-donkey-kong` | 1981 · Girder climb description |
