# co-game — Project Overview

> This file is project-owned identity: edit freely after creation. The upgrade
> pipeline seeds `docs/project.md` only when it is missing and never overwrites
> it. `docs/context.md` points here for the one-sentence description and type.

## Project Overview

- **Description**: Arcade game development workspace (variant: co-game) that builds Canvas/TypeScript retro arcade games with a game-specialist agent team, hosting four game projects (pacman, portal, bubble-bobble, donkey-kong) plus a shared ECS core library.
- **Type**: web — each `projects/<name>` is a zero-dependency Vite + Vanilla TypeScript app rendering to HTML5 Canvas with procedural Web Audio.
- **Status**: Active development
- **Template**: common v0.7.0 (upgraded 2026-09-27, `.claude/template-version.txt`)

## Layout

| Path | Role |
|------|------|
| `projects/pacman` | Pac-man clone — ghost AI, tunnel wrapping, tile-based movement (test coverage in `projects/pacman/tests/`) |
| `projects/portal` | Multi-game portal shell with score adapter |
| `projects/bubble-bobble` | Bubble Bobble clone |
| `projects/donkey-kong` | Donkey Kong clone |
| `src/ecs/` | Shared ECS core + arcade/puzzle template entities — verified by root `tests/ecs-core.test.ts`, `tests/arcade-puzzle-template.test.ts`; spec in `docs/scene-management.md` |
| `agents/` | Game-specialist agent team (see [AGENTS.md](../AGENTS.md)) |
| `docs/co-game.context.md` | Variant customization layer (tech stack, skills, workflow) |

## Conventions

- Stack: TypeScript 5.7+, Vite 6, Vitest 3, bun. Zero runtime dependencies.
- Game-design procedures live in `procedures/*.yaml`; quality gates in `decisions/gates.yaml`; ownership in `governance/raci.yaml`; stage flow in `process/stages.yaml`.

---

*Last reviewed 2026-09-28 (session: project-state sync and cleanup, `docs/designs/2026-09-28-project-state-sync-and-cleanup-design.md`).*
