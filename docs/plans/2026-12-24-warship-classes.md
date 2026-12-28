# Destroyer, Battleship and Artillery Implementation Plan

> **For agentic workers:** execute with superpowers:subagent-driven-development under the dev-workflow overrides: one worktree per task, Sonnet implementers, review and `--no-ff` merge into `feat/warship-classes`.

**Goal:** Add three ship classes beside the Warship, including Artillery that shells buildings.

**Architecture:** Each class is its own `UnitType`, all run by `WarshipExecution`, parameterised by a per-type stats table. A `Warships` type group replaces `UnitType.Warship` wherever the code means "any ship".

**Tech Stack:** TypeScript, Vitest, Lit, WebGL2.

**Spec:** `docs/specs/2026-12-24-warship-classes-design.md`

## Progress
- [x] Task 0: Tooling and baseline
- [x] Task 1: Ship types exist and behave like ships
- [x] Task 2: Class stats and combat rules
- [x] Task 3: Return fire
- [x] Task 4: Artillery bombardment
- [x] Task 5: Build and control the new ships in the UI
- [x] Task 6: Sprites and map effects
- [x] Task 7: End-to-end play check

Order: 0 → 1 → (2, 5, 6 in parallel) → 3 → 4 → 7. Tasks 3 and 4 need 2.

## Global Constraints
- Node >= 24.15.0 (24 line), npm >= 12.1.0; install with `npm run inst`, never `npm install`.
- Engine is deterministic: integer maths, seeded PRNG, no approximated `Math` functions; new state is snapshotted.
- All `packages/engine*` changes include tests. `npm test`, `npm run typecheck`, `npm run lint` pass.
- Player-visible text goes through `translateText()`; add strings to `resources/lang/en.json` only.
- `UnitType` values: `"Destroyer"`, `"Battleship"`, `"Artillery"`. Warship stats and price do not change.
- New art is original. Nations never build the new classes.

## Review Focus
1. A mixed selection is moved: every selected class moves (Task 1).
2. A building belonging to an ally, teammate or yourself is in Artillery range: never shelled (Task 4).
3. The target building is gone, or its owner became friendly, while the shell is in flight: nothing happens (Task 4).
4. Two Artillery hit the same building: one message, one relation penalty (Task 4).
5. An attacker sits outside the patrol area: the ship does not wander after it (Task 3).

---

### Task 0: Tooling and baseline
No worktree; no code.
- [x] With the user's go-ahead, install Node 24.15+ (version manager, not system-wide) and `npm install --global --ignore-scripts npm@12.1.0`.
- [x] `npm run inst`, then `npm test`, `npm run typecheck`, `npm run lint`. Record the results here as the baseline.

Baseline (2026-12-24, Node 24.24.0 / npm 12.1.0): 1015 test files, 16777 tests passed, 3 skipped; typecheck and lint pass. Every shell: `source ~/.nvm/nvm.sh && nvm use 24`.

### Task 1: Ship types exist and behave like ships
**Files:**
- Modify: `packages/engine-api/src/game/GameTypes.ts`, `StatsSchemas.ts`; `engine-lib/src/configuration/Config.ts`, `game/PackedUnitUpdates.ts`; `engine/src/configuration/EngineConfig.ts`; `engine/src/game/{Game,UnitImpl,PlayerImpl,GameImpl}.ts`; `engine/src/GameRunner.ts`; `engine/src/execution/{WarshipExecution,ConstructionExecution,MoveWarshipExecution,ShellExecution,DoomsdayClockExecution}.ts`; `engine/src/execution/nation/NationWarshipBehavior.ts`; `engine/src/execution/utils/AiAttackBehavior.ts`; `engine/src/editor/EditorCommands.ts`
- Test: `tests/ShipClasses.test.ts`

**Produces:**
- `UnitType.Destroyer | Battleship | Artillery`, each with `UnitParamsMap` entry `{ patrolTile: TileRef }`, added to `BuildableAttacks`, appended at the END of the packed unit type list.
- `export const Warships = unitTypeGroup([Warship, Destroyer, Battleship, Artillery] as const)`; `export type WarshipType`.
- `unitInfo(t).maxHealth`: Destroyer 600, Battleship 2500, Artillery 600.
- Cost (n = that class owned, per-class count): Destroyer `min(600_000,(n+1)*150_000)`; Battleship and Artillery `min(2_000_000,(n+1)*500_000)`.
- Stat keys: `dstr`, `bshp`, `arty`.

Rules for existing `UnitType.Warship` uses:
- Ship mechanics (spawn, move, dock capacity, heal, veterancy, nukes, doomsday, stats, loss messages, conquest capture, editor, game start): `Warships`.
- Nation code reading ENEMY ships: `Warships`. Reading or building its OWN ships, tutorial, crowd control: `Warship` only.
- Where the compiler demands a client entry (`Record<UnitType,…>`), reuse the Warship's; Tasks 5 and 6 replace it.

- [ ] **Step 1: Failing tests** (setup as in `tests/Warship.test.ts`; `test.each` over the three new types)
  - built from a port: `expect(player1.units(type)).toHaveLength(1)` and `maxHealth()` equals the value above
  - cost: with `infiniteGold: false`, `unitInfo(type).cost(game, player1)` is 150_000n / 500_000n / 500_000n for the first, and owning a Warship does not raise it
  - `MoveWarshipExecution` with one id of each of the four classes changes all four `warshipState().patrolTile`
  - a damaged ship of each class retreats and docks; a level-1 port docks only one of two mixed ships
  - with the type in `disabledUnits`, `canBuild` returns false
  - an existing Warship's shells damage each new class
- [ ] **Step 2:** `npx vitest ShipClasses --run` → FAIL (unknown unit type)
- [ ] **Step 3:** Implement. Until Task 2, all classes use Warship combat behaviour.
- [ ] **Step 4:** `npm test && npm run typecheck && npm run lint` → pass
- [ ] **Step 5:** Commit `Add Destroyer, Battleship and Artillery ship types`

Done, merge 714ed9764. Also landed here: build-bar tiles (reusing the Warship icon), per-class stats table rows, `unit_type.*` and `build_menu.desc.*` strings. `WarshipExecution` input takes an optional `shipType`. `tests/client/scenario/ScenarioEditing.test.ts` flaked once under load.

### Task 2: Class stats and combat rules
**Files:** Modify `EngineConfig.ts`, `WarshipExecution.ts`, `ShellExecution.ts`; Test `tests/ShipClassCombat.test.ts`
**Produces:** `EngineConfig.shipStats(type: WarshipType): ShipStats` with
`{ range: number; reloadTicks: number; damagePercent: number; stepsPer2Ticks: number; attacksShips: boolean; capturesTrade: boolean }`

| type | range | reloadTicks | damagePercent | stepsPer2Ticks | attacksShips | capturesTrade |
|---|---|---|---|---|---|---|
| Warship | `warshipTargettingRange()` | `warshipShellAttackRate()` | 100 | 2 | true | true |
| Destroyer | 100 | 15 | 60 | 4 | true | true |
| Battleship | 150 | 20 | 160 | 2 | true | false |
| Artillery | 260 | 150 | 0 | 1 | false | false |

- Nation code: boat-route blockers count only classes with `attacksShips`; `dangerRange()` and `hostileWarshipsNear` use the ship's `shipStats` range instead of `warshipTargettingRange()`. Artillery never records veterancy.
- Destroyer damage is doubled against Battleship and Artillery, after `damagePercent`; veterancy still applies.
- `stepsPer2Ticks`: patrol and retreat moves per two ticks (1 means every other tick); trade hunting moves this many steps per tick.

- [ ] **Step 1: Failing tests** (spy on `shipStats` where the small map cannot show a range)
  - `shipStats` returns the table above
  - damage per shell: Destroyer on Warship in [120,180]; Destroyer on Battleship in [240,360]; Battleship on Warship in [320,480]
  - over 10 ticks of patrol, Destroyer makes 20 moves, Warship 10, Artillery 5
  - Artillery never fires at ships or transports; Battleship and Artillery leave a trade ship uncaptured; Destroyer captures it
  - a Battleship kill of a Destroyer gives veterancy
- [ ] **Step 2:** `npx vitest ShipClassCombat --run` → FAIL
- [ ] **Step 3:** Implement `shipStats` and read it in place of the `warship*` calls.
- [ ] **Step 4:** tests, typecheck, lint pass
- [ ] **Step 5:** Commit `Give each ship class its own stats and combat rules`

Done, merge b363e8a80. Artillery is left out of the hostile fleet a nation sizes its sea-lane squad against. Artillery moves on even ticks only.

### Task 3: Return fire
**Files:** Modify `Game.ts`, `UnitImpl.ts` (and its snapshot), `ShellExecution.ts`, `WarshipExecution.ts`; Test `tests/ShipReturnFire.test.ts`
**Produces:** `Unit.recordAttacker(attacker: Unit): void`; `Unit.lastAttack(): { attacker: Unit; tick: number } | undefined`

A ship with `attacksShips`, patrolling, with no target, hit within the last 50 ticks by a live ship farther than its own range, moves toward it. It never takes a step farther than `warshipPatrolRange()` from its patrol tile; it holds there instead. Applies to the Warship.

- [ ] **Step 1: Failing tests**
  - a Destroyer hit by a Battleship from outside its range gets closer each tick until in range, then fires
  - with the attacker far beyond the patrol area, distance to patrol tile never exceeds `warshipPatrolRange()`
  - retreating, docked and Artillery ships do not close in
  - 50 ticks after the last hit, or once the attacker is sunk, patrol resumes
  - a snapshot round trip keeps `lastAttack()`
- [ ] **Step 2:** `npx vitest ShipReturnFire --run` → FAIL
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** tests, typecheck, lint pass
- [ ] **Step 5:** Commit `Make ships close in on attackers that outrange them`

Done, merge 69df19ae9. A fresh move order wins for 50 ticks. A ship outside its patrol area sails back rather than holding. The NationGoldPerMinute snapshot changed with this behaviour. Check range-edge drifting in Task 7.

### Task 4: Artillery bombardment
**Files:**
- Create: `packages/engine/src/execution/ArtilleryShellExecution.ts`
- Modify: `WarshipExecution.ts`, `snapshot/ExecutionRegistry.ts`, `resources/lang/en.json`
- Test: `tests/Artillery.test.ts`

**Consumes:** `shipStats(UnitType.Artillery)`
**Produces:** `new ArtilleryShellExecution(spawn: TileRef, owner: Player, ship: Unit, target: Unit)` — a `Shell` unit flying like `ShellExecution` (3 steps per tick), with its own snapshot type.

- Target: nearest of `Structures.types` within 260 whose owner passes `owner.canAttackPlayer(o, true)`; under construction counts. One shot per `reloadTicks`, only while patrolling.
- Impact: if the target is still active and still attackable, `target.delete(true, owner)`, `victim.updateRelation(owner, -100)`, and a message to the victim with key `events_display.artillery_destroyed`: `"{name}'s artillery destroyed your {unit}"`. Otherwise nothing.
- No change to territory, troops, fallout or water. SAMs ignore shells.

- [ ] **Step 1: Failing tests**
  - an enemy level-3 City in range is gone after impact; a second building nearby survives; victim's tile count and troops are unaffected by the hit (compare with a control tick)
  - own, allied and teammate buildings are never targeted
  - alliance formed while the shell is in flight: building survives, no message
  - target deleted in flight: no error, no message
  - two Artillery on one building: exactly one message and one -100
  - second shot comes only after 150 ticks; a snapshot round trip with a shell in flight still destroys the target
- [ ] **Step 2:** `npx vitest Artillery --run` → FAIL
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** tests, typecheck, lint pass
- [ ] **Step 5:** Commit `Let Artillery ships shell buildings`

Done, merge 2b3d3fa36. Shells of a sunk Artillery die after `shellLifetime` (50 ticks). Shots are 151 ticks apart. Also changed `EventsDisplay.ts` (translates `{unit}`) and `tests/util/ScriptedGame.ts` (scripted players now build Artillery, which the all-executions snapshot test requires).

### Task 5: Build and control the new ships in the UI
**Files:** Modify `src/client/hud/layers/{BuildMenu,UnitDisplay,PlayerInfoOverlay}.ts`, `hud/layers/lib/StatsColumns.ts`, `controllers/{WarshipSelectionController,HoverHighlightController,SoundEffectController}.ts`, `InputHandler.ts`, `UserSettings.ts` and the keybind settings screen, `components/GameConfigSettings.ts`, `scenario/{ScenarioDocument,UnitTool}.ts`, `scenario/editor/**`, `resources/lang/en.json`; Test `tests/ShipClassUi.test.ts`
**Consumes:** `Warships`
- Also: the editor's `place_warship` command (`packages/engine-api/src/EditorCommands.ts` and the engine handler) takes an optional `shipType`, and the scenario editor can place every class; lobby disabled-units list and `BuildMenu` table get all three.
- Strings: `unit_type.{destroyer,battleship,artillery}` = "Destroyer", "Battleship", "Artillery"; `build_menu.desc.*` = "Fast, cheap ship. Strong against Battleships and Artillery", "Heavy, long-range ship that beats Warships", "Shells enemy buildings from far away. Cannot fight ships".
- Keybinds `buildDestroyer`, `buildBattleship`, `buildArtillery`, unbound by default, rebindable.
- Every "requires port" rule that names the Warship covers all ships.
- [ ] **Step 1: Failing tests**: the build menu table has an entry per class with those keys; box selection returns a mixed fleet; a bound `buildDestroyer` key yields `UnitType.Destroyer`; a disabled class is absent from the build bar.
- [ ] **Step 2:** `npx vitest ShipClassUi --run` → FAIL
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** tests, typecheck, lint pass
- [ ] **Step 5:** Commit `Add the new ships to menus, controls and editor`

Done, merge bfae21b08, plus a follow-up wiring the new icons and disabling the new classes in the tutorial. Not covered: the profile "Warships Built" stat and `HelpModal` still describe only the Warship.

### Task 6: Sprites and map effects
**Files:** Create `resources/sprites/{destroyer,battleship,artillery}.png` (11x11, grey levels 180/130/70 like `warship.png`) and an icon SVG each in `resources/images/`; Modify `resources/atlases/unit-atlas.png` and `unit-atlas-newyear.png` (append 3 cells of 13px), `render/types/{UnitType,index}.ts`, `render/gl/passes/{UnitPass,CrosshairPass,PointLightPass,BarPass}.ts`, `passes/fx-pass/FxSpritePass.ts`, `hud/SpriteLoader.ts`, `BuildMenu.ts` and `PlayerInfoOverlay.ts` icons; Test `tests/ShipClassSprites.test.ts`
- Retreat and combat tints, crosshair, lights, health bar (per-type max health) and sinking effect cover every ship. Warship cosmetic effects stay Warship-only.
- [ ] **Step 1: Failing test**: atlas width is `13 * 15`; each new type has a column, sprite URL and max health.
- [ ] **Step 2:** `npx vitest ShipClassSprites --run` → FAIL
- [ ] **Step 3:** Draw the sprites with visibly different silhouettes (narrow, broad, long-barrelled) and wire them.
- [ ] **Step 4:** tests, typecheck, lint pass
- [ ] **Step 5:** Commit `Add ship class artwork`

Done, merge c37b1c837. Icons are wired into menus when Task 5 merges. The shader change (train cosmetic bound) has not been compiled on a GPU: check in Task 7.

### Task 7: End-to-end play check
- [x] `npm test`, `npm run typecheck`, `npm run lint`, `npm run build-prod`.
- [x] With the `run-openfront` skill, start a solo game: build a port and each ship, select and move a mixed fleet, fight, watch Artillery destroy a building and the message appear. Save screenshots and note balance impressions for the user.

Result (2026-12-26): solo game on World. Built Port, Warship, Destroyer, Battleship, Artillery; selected and moved the fleet; a German city stayed for 137 ticks with no Artillery and was destroyed 32 ticks after one was built. No shader or page errors (only a refused connection to the closed-source API). Screenshots in `../openfront-playcheck/`.

Not seen in the game: a ship-to-ship fight, return fire, the victim's message (only the victim receives it), retreat blink, train cosmetics. Fights, return fire and the message have automated tests.

`tests/server/RenderHtml.test.ts` fails if `static/` from `npm run build-prod` exists; delete it before `npm test`.

