# Bubble Bobble UI & Accessibility Specification

> **Baseline**: `docs/ui-spec-a11y.template.md` · **Tokens**: `projects/bubble-bobble/src/tokens.css`

## 1. Accessibility Baseline

- **Multi-Modal Signaling**: Bubble capture, pop chains, stage clear, damage, pause, and game over pair visual state changes with audio SFX and ARIA live-region announcements (`#a11y-announcer`).
- **PSE Flash Cap**: <= 2 Hz; `@media (prefers-reduced-motion: reduce)` resolves `--motion-duration-*` to `0ms`.
- **Contrast & Theme**: WCAG 2.1 AA >= 4.5:1 on HUD text; `[data-theme="high-contrast"]` supported.
- **Keyboard & Focus**: Full keyboard-only playability; focusable `<canvas tabindex="0">` with `:focus-visible` ring.

## 2. Per-Entity Differentiation (Color-Independent)

| Entity | Silhouette / Shape | Animation / Motion Cue |
|---|---|---|
| Bub (Player) | Spined dragon sprite | Walk, jump, bubble-blow mouth pose |
| Zen-Chan / Mighta / Monsta | Distinct enemy silhouettes | Patrol walk / rock throw / diagonal bounce |
| Captured Enemy Bubble | Circular bubble enclosing enemy | Rising float + wobble before escape |
| Skel-Monsta (Hurry Up) | Skull silhouette | Direct pursuit after hurry-up warning |
| Fruit / Bonus Item | Distinct fruit/gem shapes | Bounce-and-settle + floating score popup |
