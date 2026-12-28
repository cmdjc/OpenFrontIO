# Research: new warship classes

Examined upstream commit 52759d1a8.

## How warships work today
- One `UnitType.Warship`. Behaviour: `packages/engine/src/execution/WarshipExecution.ts` (patrol, target transport > warship > trade ship, capture trade ships, retreat to port and dock to heal).
- Stats: 1000 HP (`engine-lib/src/configuration/Config.ts`), targeting range 130, patrol range 100, reload 20 ticks (`engine/src/configuration/EngineConfig.ts`); 10 ticks = 1 s.
- Price: min(1,000,000, (n+1) * 250,000).
- Damage: `ShellExecution.effectOnTarget`, 200-300 per shell, scaled up by veterancy. Shells move 3 tiles per tick.
- Spawn: water tile, from the closest finished port in the same water body (`PlayerImpl.warshipSpawn`).
- Buildings have no health. They are removed by `unit.delete` (atom bomb, `NukeExecution.detonate`) or lose levels (`decreaseLevel`).
- `UnitType.Warship` appears 113 times in 42 files (32 of them in `NationWarshipBehavior.ts`).
- `unitTypeGroup` (`engine-api/src/game/GameTypes.ts`) already groups types, e.g. `Nukes`.
- Ship sprite: `resources/sprites/warship.png`; map rendering uses `resources/atlases/unit-atlas.png` via `UnitPass.ts`.

## Upstream stance
- New contributors: UI work and small bug fixes only; PRs need an `approved` issue.
- Issue #4631 (nuclear submarine) closed as not approved. PR #3566 (warship anti-air) closed: "not in scope or approved".

## Options
A. Each class is its own unit type with shared ship behaviour. B. One Warship type with a class field.
Chosen: A (price, counts, build menu and icons are already keyed on unit type).

## Tooling
Project needs Node >= 24.15 and npm >= 12.1; this machine has 22.20.0 / 11.6.1.
