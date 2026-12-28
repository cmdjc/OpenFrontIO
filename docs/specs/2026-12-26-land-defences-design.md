# Design: Land Artillery and Coastal Defence Battery

Builds on `feat/warship-classes`; branch `feat/land-defences`. Replaces the two "saved for later" notes.

## Land Artillery (building)

Chosen by the user:

- The player clicks each shot inside its radius; then it reloads (about 20 s).
- Radius about 150, blast about 18 tiles.
- Destroys buildings, kills troops, strips land. No fallout or water. SAMs cannot stop it.
- Hits own and allied things too, like a nuke. Any player may be targeted; shelling counts as an attack, like a nuke.
- Build 1.5M, 300k per shot.
- Upgrades extend the radius.

Proposed (not chosen by the user):

- Radius 150, +25 per level, at most 250 (level 5). An upgrade costs the build price. Build time 10 s.
- Troop losses per tile as for an atom bomb. Alliances break by the atom bomb's rule.
- "18 tiles" is the blast radius. Ships and units on water are unaffected.
- The shot is picked in the build bar like a bomb and fires from the nearest loaded Land Artillery in range. The range and blast are drawn while aiming.
- The victim gets a message.

## Coastal Defence Battery (building)

Chosen by the user:

- Fires on any hostile ship, warships and transports. Range 130.
- Upgradable; each level fires more often.
- Removed by capture, nukes or Artillery (ship or land). Slow reload.
- Built on own land near water (about 20 tiles). Price 300k.

Proposed:

- Damage as a Warship shell (200-300). Reload 4 s at level 1; level n reloads in 4 s / n, at most level 5.
- Price flat 300k per level. Build time 5 s. Ignores trade ships.

## Both

- Can be disabled in lobby settings and placed in the scenario editor. Text through `translateText()`, `en.json` only. Original art. Rebindable hotkeys, unbound by default.
- Computer nations do not build them. Not in the tutorial.
- Engine stays deterministic; new state is snapshotted; engine changes are tested.

## Approaches

- Land shot: (A, chosen) its own buildable attack type, reusing the bomb aiming flow; (B) a new "fire" command on the selected building, which needs new controls. A follows "like a nuke".
- Battery: its own structure run by its own execution, reusing `ShellExecution`, as the Defense Post does.

## Non-goals

Nation AI for either; upgrades for the Artillery ship.

## Balance risk

Land Artillery is close to a reusable atom bomb without fallout. Only price and reload limit it.

## Change, 2026-12-27

The strike flies in an upward arc like a nuke (4 tiles of curve per tick), and aiming previews that arc from the gun that would fire.
