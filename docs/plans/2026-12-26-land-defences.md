# Land Artillery and Coastal Battery Implementation Plan

> **For agentic workers:** superpowers:subagent-driven-development under dev-workflow: one worktree per task, Sonnet implementers, test first, review, `--no-ff` merge into `feat/land-defences`.

**Spec:** `docs/specs/2026-12-26-land-defences-design.md` (its numbers are binding).

## Progress
- [x] Task 1: Both buildings exist
- [x] Task 2: Coastal battery fires at ships
- [x] Task 3: Land Artillery shots
- [x] Task 4: Menus, aiming and editor
- [x] Task 5: Artwork
- [x] Task 6: Play check
  - Done 2026-12-27: 17134 tests passed, 3 skipped; typecheck, lint and build-prod clean. In a solo World game both were built and upgraded, a strike destroyed an enemy city, and a battery shell hit a transport on the tick it disappeared. Troop losses from a strike were not measured in the browser. The strike was changed to fly in an arc (see the design doc) before this was ticked.

Order: 1 → (2, 3, 5 in parallel) → 4 → 6.

## Global Constraints
As in `docs/plans/2026-12-24-warship-classes.md`. Run `npm test -- --maxWorkers=4`; delete `static/` first if `build-prod` has run. No attribution lines in commits.

## Review Focus
1. A click outside every loaded Land Artillery's radius: nothing fires, no gold is taken (Task 3).
2. The firing building is destroyed or captured after launch: the shell still lands, nothing crashes (Task 3).
3. Two clicks before reload: one shot, one charge (Task 3).
4. A battery whose owner allies with a ship's owner: it holds fire (Task 2).
5. A captured battery or Land Artillery works for its new owner and does not inherit a ready shot (Tasks 2, 3).

### Task 1: Both buildings exist
- `UnitType.LandArtillery = "Land Artillery"`, `UnitType.CoastalBattery = "Coastal Battery"`, in `Structures`, appended to the packed type list, with stats keys, costs, build times, upgrade limits (level 5).
- `UnitType.ArtilleryStrike = "Artillery Strike"` as a buildable attack costing 300_000, not yet launchable.
- Coastal Battery spawns only on own land with water within 20 tiles.
- Follow every place `DefensePost` and `SAMLauncher` are handled (`grep`); Artillery ship shells and nukes affect both.
- Tests: `tests/LandDefences.test.ts` — costs, placement accepted near water and refused inland, upgrade to 5 and no further, disabled units, capture.

Done, merge a3bf34aa6. Added `UnitInfo.maxLevel` and `engine/src/game/NearWater.ts`. Buildings run a `NoOpExecution` until Tasks 2 and 3.

### Task 2: Coastal battery fires at ships
- Create `engine/src/execution/CoastalBatteryExecution.ts` with a snapshot type; add to `structureExecution` and `ExecutionRegistry`.
- Targets: hostile transports first, then nearest warship of any class, within 130. Reload `floor(40 / level)` ticks. Shells record the attacker only for ships.
- Tests: fires on each ship type; ignores trade ships, allies, out of range, under construction; level 2 fires twice as often; snapshot round trip.

Done, merge 9ecb8edb4. Also shells docked hostile ships, per "any hostile ship". `coastalBatteryRange()` is in engine-lib `Config` for the aiming preview.

### Task 3: Land Artillery shots
- Create `engine/src/execution/ArtilleryStrikeExecution.ts` (snapshotted); `canBuild(ArtilleryStrike, tile)` returns the nearest loaded Land Artillery within `150 + 25 * (level - 1)`, or false. Reload 200 ticks per building.
- Impact, radius 18: delete buildings, relinquish land, apply `nukeDeathFactor` troop losses as for an atom bomb; no water conversion or fallout; alliance breaking and relations as `NukeExecution` does; message `events_display.artillery_strike`.
- Tests: each effect, own and allied hits, Review Focus 1-3 and 5, SAMs ignore it.

Done, merge fa29441d8. Shared blast code moved to `execution/BlastEffects.ts`. Troops aboard transports are lost as with an atom bomb.

### Task 4: Menus, aiming and editor
- Build bar, build menu, tooltips, hotkeys, lobby and scenario disable lists, editor placement, tutorial exclusion (`SinglePlayerModal`), sounds.
- Aiming a strike draws each loaded Land Artillery's radius and the 18-tile blast (`BuildPreviewController`); selecting a battery ghost draws range 130.
- Left from Task 1: map render type lists (buildings are probably invisible until added), editor water and level-5 checks, `CrowdControlEffects.ts` structure list, bulk-upgrade prices past level 5, and the "nukes disabled" playlist modifier should disable Land Artillery and its strike.
- Launch is the normal `build_unit` intent with `ArtilleryStrike`; `allowBetrayal` works as for bombs. A gun is loaded only when `missileTimerQueue().length === 0` (not `isInCooldown()`). Draw with `config.landArtilleryRange(level)`, `artilleryStrikeRadius()`, `coastalBatteryRange()`.
- Tests: menu entries, keybinds, disabled classes hidden, preview radii.

Done, merge 162e7f347. "Nukes disabled" also removes Land Artillery and its strike; disabling Land Artillery disables the strike. No inbound warning for a strike.

### Task 5: Artwork
- Original icons and structure sprites for both buildings, and a shell flight using the existing shell sprite. Test: each type has an icon and sprite; look at enlarged previews.

Done, merge 230f2ef08. The client expects a strike in flight to be a moving unit of type `Artillery Strike`, deleted with `reachedTarget` on impact (check against Task 3). No reload bar on either building.

### Task 6: Play check
- All four checks; then in a solo game build both, sink a ship with the battery, shell a building with a strike, save screenshots to `../openfront-playcheck/`.
