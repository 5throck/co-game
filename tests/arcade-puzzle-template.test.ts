import { describe, test, expect, beforeEach } from "bun:test";
import { World } from "../src/ecs/ecs-core";
import {
  Transform,
  Velocity,
  BoundingBox,
  GridPosition,
  ScoreValue,
  CollisionSystem,
  GridSystem,
  ScoreManager,
  GameStateEventBus,
  prefersReducedMotion,
  toggleHighContrastTheme,
  bindAriaLiveAnnouncer,
} from "../src/ecs/arcade-puzzle-template";

describe("Arcade & Puzzle ECS Extensions (templates/co-game/src/ecs/arcade-puzzle-template.ts)", () => {
  let world: World;

  beforeEach(() => {
    world = new World();
  });

  test("GridSystem syncs grid col/row to transform coordinates", () => {
    const gridSys = new GridSystem();
    world.addSystem(gridSys);

    const entity = world.createEntity();
    world.addComponent(entity, new GridPosition(3, 4, 32));
    world.addComponent(entity, new Transform(0, 0));

    world.update(0.016);

    const t = world.getComponent(entity, Transform)!;
    expect(t.x).toBe(96);
    expect(t.y).toBe(128);
  });

  test("CollisionSystem detects AABB box overlaps", () => {
    const colSys = new CollisionSystem();
    world.addSystem(colSys);

    const player = world.createEntity();
    world.addComponent(player, new Transform(10, 10));
    world.addComponent(player, new BoundingBox(32, 32));

    const item = world.createEntity();
    world.addComponent(item, new Transform(20, 20));
    world.addComponent(item, new BoundingBox(32, 32));

    const distantObj = world.createEntity();
    world.addComponent(distantObj, new Transform(200, 200));
    world.addComponent(distantObj, new BoundingBox(32, 32));

    world.update(0.016);

    expect(colSys.activeCollisions.length).toBe(1);
    expect(colSys.activeCollisions[0].entityA).toBe(player);
    expect(colSys.activeCollisions[0].entityB).toBe(item);
  });

  test("ScoreManager accumulates score correctly", () => {
    const scoreMgr = new ScoreManager();
    expect(scoreMgr.score).toBe(0);

    const item = new ScoreValue(150);
    scoreMgr.addScore(item.points);
    expect(scoreMgr.score).toBe(150);

    scoreMgr.reset();
    expect(scoreMgr.score).toBe(0);
  });

  test("GameStateEventBus dispatches typed and wildcard listeners", () => {
    const bus = new GameStateEventBus();
    const seen: string[] = [];
    const offPower = bus.on("power_active", (e) => seen.push(`power:${e.value}`));
    const offAny = bus.onAny((e) => seen.push(`any:${e.type}`));

    bus.emit({ type: "power_active", value: true });
    offPower();
    bus.emit({ type: "stage_clear" });
    offAny();
    bus.emit({ type: "game_over" });

    expect(seen).toEqual(["power:true", "any:power_active", "any:stage_clear"]);
  });

  test("bindAriaLiveAnnouncer sets polite vs assertive politeness and text", () => {
    const bus = new GameStateEventBus();
    const attrs: Record<string, string> = {};
    const el = {
      textContent: null as string | null,
      setAttribute(k: string, v: string) { attrs[k] = v; },
    };
    const unbind = bindAriaLiveAnnouncer(bus, el);

    bus.emit({ type: "score", value: 1200 });
    expect(attrs["aria-live"]).toBe("polite");
    expect(el.textContent).toBe("Score 1200");

    bus.emit({ type: "game_over" });
    expect(attrs["aria-live"]).toBe("assertive");
    expect(el.textContent).toBe("Game over");
    unbind();
  });

  test("toggleHighContrastTheme toggles [data-theme=high-contrast] and prefersReducedMotion is safe", () => {
    const attrs = new Map<string, string>();
    const root = {
      getAttribute: (k: string) => attrs.get(k) ?? null,
      setAttribute: (k: string, v: string) => { attrs.set(k, v); },
      removeAttribute: (k: string) => { attrs.delete(k); },
    };
    expect(toggleHighContrastTheme(root)).toBe(true);
    expect(attrs.get("data-theme")).toBe("high-contrast");
    expect(toggleHighContrastTheme(root)).toBe(false);
    expect(attrs.has("data-theme")).toBe(false);
    expect(prefersReducedMotion(() => ({ matches: true }))).toBe(true);
    expect(prefersReducedMotion(() => ({ matches: false }))).toBe(false);
    expect(prefersReducedMotion(undefined)).toBe(false);
  });
});
