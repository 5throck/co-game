import { describe, expect, it } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
const GAMES = ["portal", "pacman", "donkey-kong", "bubble-bobble"] as const;

describe("game-UI token baseline (T-20261201-017)", () => {
  it("ships docs/design-tokens.game.template.css with 3-layer baseline, high-contrast, and reduced-motion", () => {
    const templatePath = join(ROOT, "docs/design-tokens.game.template.css");
    expect(existsSync(templatePath)).toBe(true);
    const css = readFileSync(templatePath, "utf8");
    expect(css).toContain("--game-color-bg:");
    expect(css).toContain("--hud-bg:");
    expect(css).toContain("--focus-ring-color:");
    expect(css).toContain("--motion-duration-fast:");
    expect(css).toContain('[data-theme="high-contrast"]');
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  it("declares per-game tokens.css with 3-layer baseline across all 4 games", () => {
    for (const game of GAMES) {
      const p = join(ROOT, "projects", game, "src", "tokens.css");
      expect(existsSync(p)).toBe(true);
      const css = readFileSync(p, "utf8");
      expect(css).toContain("--hud-bg:");
      expect(css).toContain("--focus-ring-color:");
      expect(css).toContain('[data-theme="high-contrast"]');
      expect(css).toContain("@media (prefers-reduced-motion: reduce)");
    }
  });

  it("configures all 5 concrete scanRoots in variant.json (no globs, all exist)", () => {
    const variant = JSON.parse(readFileSync(join(ROOT, "variant.json"), "utf8"));
    const roots: string[] = variant.designLint?.scanRoots ?? [];
    expect(variant.designLint?.enabled).toBe(true);
    expect(roots).toEqual([
      "src",
      "projects/portal/src",
      "projects/donkey-kong/src",
      "projects/bubble-bobble/src",
      "projects/pacman/src",
    ]);
    for (const r of roots) {
      expect(r.includes("*")).toBe(false);
      expect(existsSync(join(ROOT, r))).toBe(true);
    }
  });
});
