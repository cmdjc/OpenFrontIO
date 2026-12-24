# Design: Destroyer, Battleship and Artillery ships

## Intent
Make naval play richer: fleet mix should matter, and ships should be able to attack land.
Built in a personal fork first; a working version may later be used to pitch it upstream.

## Goals
- Three new buildable ship classes beside the unchanged Warship.
- Counter-play: Battleship beats Warship; a group of Destroyers beats Battleship and Artillery; Artillery threatens buildings only.

## Non-goals (first version)
- Computer-controlled nations building the new classes.
- Submarines, carriers, air defense, player-picked artillery targets.
- Any change to Warship stats or price.

## Approaches
- A (chosen): each class is its own `UnitType`, sharing ship behaviour with per-class stats. Fits price, counts, build menu and icons. Cost: every `UnitType.Warship` use must be judged "any ship" or "Warship only".
- B: one Warship type with a class field. Selection and movement work unchanged, but price, counts, menu and icons need special cases and the behaviour code fills with branches.

## Classes
Numbers are proposed starting values for playtesting, not user-chosen. n = ships of that class owned.

| | Warship (today) | Destroyer | Battleship | Artillery |
|---|---|---|---|---|
| Price | min(1M, (n+1)*250k) | min(600k, (n+1)*150k) | min(2M, (n+1)*500k) | same formula as Battleship |
| Health | 1000 | 600 | 2500 | 600 |
| Shell damage | 200-300 | 120-180 | 320-480 | none vs ships |
| Reload | 2 s | 1.5 s | 2 s | 15 s |
| Range | 130 | 100 | 150 | 260 |
| Speed (tiles/tick) | 1 | 2 | 1 | 0.5 |
| Shoots ships and transports | yes | yes | yes | no |
| Captures trade ships | yes | yes | no | no |

- Destroyers do double damage to Battleship and Artillery.
- Counter-play is a playtest aim, judged at roughly equal gold; numbers are tuned after playing, with no fixed pass mark.
- Price is counted per class.

## Artillery bombardment
- Automatically shells the nearest building in range owned by a player it can attack (same hostility rule warships use for ships, so any non-ally).
- The player only moves the ship.
- Each shell destroys only the targeted building, whole, whatever its level. No territory loss, troop loss, fallout or water conversion.
- The victim gets a "building destroyed by <player>" message, and their relation toward the attacker worsens as it does for a nuke. Computer nations gain no other new behaviour.
- SAM launchers do not intercept shells.
- Balance risk: one shell can remove a high-level city, with unlimited shots. Reload, fragility and price are the levers.

## Returning fire
- A ship hit from beyond its own range moves toward the attacker, only within its patrol area, and resumes patrolling when the attacker is gone or out of reach.
- Not while retreating or docked. Artillery never does this.
- Applies to the existing Warship too (Battleship outranges it): a change to Warship behaviour, not to its stats or price.

## Shared by all ship classes
- Built from a port in the same water body; selected and moved like warships, including mixed selections.
- Retreat to port and repair; dock capacity is shared across classes.
- Affected by nukes and the Doomsday Clock as warships are.
- Each class can be disabled in lobby settings and placed in the scenario editor.
- Veterancy applies to Destroyer and Battleship; Artillery gains none.

## Interface
- Build bar, build menu, tooltips and player overlay entries per class.
- Original sprite and icon per class, in the existing style.
- Rebindable hotkeys with no default binding.
- Text goes through `translateText()`, added to `en.json` only.

## Interaction with computer nations
Nations still build only Warships. Where their code reacts to enemy ships (threat detection, targeting), all classes count.

## Testing
Vitest tests for each behaviour above; existing tests stay green; a manual run of a solo game to check build, move, fight and bombard.

## Constraints
- Engine stays deterministic (no floats from `Math`, integer damage, seeded random) and new execution state is snapshotted.
- AGPL-3.0.

## Left to the builder
Code structure for sharing ship behaviour, class order within tasks (Destroyer, Battleship, Artillery), sprite art.
