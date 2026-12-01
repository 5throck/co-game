# Donkey Kong UI & Accessibility Specification

> **Baseline**: `docs/ui-spec-a11y.template.md` · **Tokens**: `projects/donkey-kong/src/tokens.css`

## 1. Accessibility Baseline

- **Multi-Modal Signaling**: Score, hammer power-up, damage, stage clear, pause, and game over pair visual state changes with audio SFX and ARIA live-region announcements (`#a11y-announcer`).
- **PSE Flash Cap**: <= 2 Hz; `@media (prefers-reduced-motion: reduce)` resolves `--motion-duration-*` to `0ms`.
- **Contrast & Theme**: WCAG 2.1 AA >= 4.5:1 on `.help` bar and HUD text; `[data-theme="high-contrast"]` supported.
- **Keyboard & Focus**: Full keyboard-only playability; focusable `<canvas tabindex="0">` with `:focus-visible` ring.

## 2. Per-Entity Differentiation (Color-Independent)

| Entity | Silhouette / Shape | Animation / Motion Cue |
|---|---|---|
| Jumpman (Player) | Cap + overalls sprite | Walk cycle, jump arc, hammer swing |
| Donkey Kong | Large top-deck ape silhouette | Chest-beat & barrel-throw windup |
| Rolling Barrel | Round ribbed cylinder | Rolling rotation + ladder drop |
| Fireball | Flickering flame silhouette | Vertical bounce + ladder climb |
| Hammer Power-Up | T-shaped mallet | Overhead alternating swing arc |
