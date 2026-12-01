/**
 * @file arcade-puzzle-template.ts
 * @description Reference Arcade & Puzzle ECS components and systems for 2D Canvas games.
 * Built on top of ecs-core.ts for co-game variant agents (arcade-designer, puzzle-designer, game-developer).
 */

import { World, type System, type Entity } from "./ecs-core";

// ==========================================
// 1. Core Arcade / Puzzle Components
// ==========================================

export class Transform {
  constructor(
    public x: number = 0,
    public y: number = 0,
    public rotation: number = 0,
    public scale: number = 1
  ) {}
}

export class Velocity {
  constructor(
    public vx: number = 0,
    public vy: number = 0
  ) {}
}

export class BoundingBox {
  constructor(
    public width: number = 32,
    public height: number = 32
  ) {}
}

export class GridPosition {
  constructor(
    public col: number = 0,
    public row: number = 0,
    public tileSize: number = 32
  ) {}
}

export class ScoreValue {
  constructor(
    public points: number = 100,
    public collected: boolean = false
  ) {}
}

export class Health {
  constructor(
    public current: number = 100,
    public max: number = 100
  ) {}
}

// ==========================================
// 2. Systems: Collision, Grid & Score
// ==========================================

export interface CollisionEvent {
  entityA: Entity;
  entityB: Entity;
}

export class CollisionSystem implements System {
  public name = "CollisionSystem";
  public activeCollisions: CollisionEvent[] = [];

  public update(world: World, _deltaTime: number): void {
    this.activeCollisions = [];
    const entities = world.query(Transform, BoundingBox);

    for (let i = 0; i < entities.length; i++) {
      const eA = entities[i];
      const tA = world.getComponent(eA, Transform)!;
      const bA = world.getComponent(eA, BoundingBox)!;

      for (let j = i + 1; j < entities.length; j++) {
        const eB = entities[j];
        const tB = world.getComponent(eB, Transform)!;
        const bB = world.getComponent(eB, BoundingBox)!;

        if (
          tA.x < tB.x + bB.width &&
          tA.x + bA.width > tB.x &&
          tA.y < tB.y + bB.height &&
          tA.y + bA.height > tB.y
        ) {
          this.activeCollisions.push({ entityA: eA, entityB: eB });
        }
      }
    }
  }
}

export class GridSystem implements System {
  public name = "GridSystem";

  public update(world: World, _deltaTime: number): void {
    for (const entity of world.query(GridPosition, Transform)) {
      const grid = world.getComponent(entity, GridPosition)!;
      const transform = world.getComponent(entity, Transform)!;
      transform.x = grid.col * grid.tileSize;
      transform.y = grid.row * grid.tileSize;
    }
  }
}

export class ScoreManager {
  private currentScore = 0;

  public get score(): number {
    return this.currentScore;
  }

  public addScore(amount: number): void {
    this.currentScore += amount;
  }

  public reset(): void {
    this.currentScore = 0;
  }
}

// ==========================================
// 3. Shared Game-State Event Bus & A11y Helpers (T-20261201-018)
// ==========================================

export type GameStateEventType =
  | "score"
  | "power_active"
  | "damage"
  | "stage_clear"
  | "pause"
  | "game_over";

export interface GameStateEventPayload {
  type: GameStateEventType;
  value?: number | boolean;
  message?: string;
}

export type GameStateListener = (event: GameStateEventPayload) => void;

/**
 * Lightweight typed event bus for canonical game-state transitions.
 * HUD, audio, and ARIA live-region listeners subscribe without per-game ad-hoc wiring.
 */
export class GameStateEventBus {
  private listeners = new Map<GameStateEventType, Set<GameStateListener>>();
  private anyListeners = new Set<GameStateListener>();

  public on(type: GameStateEventType, listener: GameStateListener): () => void {
    let set = this.listeners.get(type);
    if (!set) {
      set = new Set();
      this.listeners.set(type, set);
    }
    set.add(listener);
    return () => set!.delete(listener);
  }

  public onAny(listener: GameStateListener): () => void {
    this.anyListeners.add(listener);
    return () => this.anyListeners.delete(listener);
  }

  public emit(event: GameStateEventPayload): void {
    const typed = this.listeners.get(event.type);
    if (typed) {
      for (const fn of typed) fn(event);
    }
    for (const fn of this.anyListeners) fn(event);
  }

  public clear(): void {
    this.listeners.clear();
    this.anyListeners.clear();
  }
}

/** Check prefers-reduced-motion safely in both browser and headless/test runtimes. */
export function prefersReducedMotion(
  matchMediaFn: ((query: string) => { matches: boolean }) | undefined =
    typeof globalThis !== "undefined" && "matchMedia" in globalThis
      ? (globalThis.matchMedia as (q: string) => { matches: boolean })
      : undefined
): boolean {
  if (!matchMediaFn) return false;
  return Boolean(matchMediaFn("(prefers-reduced-motion: reduce)")?.matches);
}

/** Toggle `[data-theme="high-contrast"]` on a target element (e.g. document.documentElement). */
export function toggleHighContrastTheme(
  root: { getAttribute(name: string): string | null; setAttribute(name: string, val: string): void; removeAttribute(name: string): void },
  force?: boolean
): boolean {
  const isHighContrast = root.getAttribute("data-theme") === "high-contrast";
  const next = force !== undefined ? force : !isHighContrast;
  if (next) {
    root.setAttribute("data-theme", "high-contrast");
  } else {
    root.removeAttribute("data-theme");
  }
  return next;
}

/** Format a canonical game-state event into an ARIA live-region announcement and politeness level. */
export function formatAriaAnnouncement(
  event: GameStateEventPayload
): { text: string; politeness: "polite" | "assertive" } {
  const assertive = event.type === "damage" || event.type === "game_over";
  const politeness: "polite" | "assertive" = assertive ? "assertive" : "polite";
  if (event.message) return { text: event.message, politeness };
  switch (event.type) {
    case "score":
      return { text: `Score ${event.value ?? 0}`, politeness };
    case "power_active":
      return { text: event.value === false ? "Power ended" : "Power active", politeness };
    case "damage":
      return { text: "Player damaged", politeness };
    case "stage_clear":
      return { text: "Stage clear", politeness };
    case "pause":
      return { text: event.value === false ? "Game resumed" : "Game paused", politeness };
    case "game_over":
      return { text: "Game over", politeness };
  }
}

/** Wire a GameStateEventBus to a DOM live-region element (`role="status"`). */
export function bindAriaLiveAnnouncer(
  bus: GameStateEventBus,
  liveRegion: { setAttribute(name: string, val: string): void; textContent: string | null }
): () => void {
  return bus.onAny((event) => {
    const { text, politeness } = formatAriaAnnouncement(event);
    liveRegion.setAttribute("aria-live", politeness);
    liveRegion.textContent = text;
  });
}
