# Way of the Cube: Bo's Beginner Method (Locked Tutorial Spec)

Status: locked by Bo on 2026-12-07. This is the source of truth for the tutorial's content.
It follows the WIRED beginner method (https://youtu.be/R-R0KrXvWbc), with Bo's changes noted.
There are 8 steps, but some steps use more than one algorithm.

Orientation throughout: yellow center on top (U), white on the bottom (D).

## Step 1: Daisy and daisy edge flipper
- Goal: four white edges around the yellow center (the "daisy").
- Daisy edge flipper: `F U' R`. Use it when a white edge sits in the top layer with its white sticker facing out to the side. It lifts the white sticker onto the top without knocking out the petals you already have. (Confirmed by Bo.)

## Step 2: White cross (new card; not on the live site yet)
- For each petal, turn the top until the petal's side sticker matches the center below it.
- Turn that face twice (two face turns, e.g. `F2`) to send the white edge to the bottom.
- Done when all four white edges are on the bottom and each one's side color matches its center. (Confirmed by Bo.)

## Step 3: First-layer corners
- Right Trigger: `R U R' U'`
- Left Trigger: `L' U' L U`
- Bo uses the 4-move triggers, not WIRED's 3-move `R U R'` / `L' U' L`.
- Show both corner cases: white sticker facing right (use the Right Trigger) and white sticker facing left (use the Left Trigger). Repeat the trigger until the corner drops in with white on the bottom. (Confirmed by Bo.)

## Step 4: Second-layer edges
- Find a top-layer edge with no yellow sticker. Turn the top until its front color matches the front center.
- Prefix with `U` (edge goes right) or `U'` (edge goes left), then do that side's trigger. This pops a first-layer corner out.
- Then do the opposite trigger to restore the popped corner and finish the insert.
  - Insert right (checked in simulation, first layer stays solved): `U R U R' U' F' U' F U`
  - Insert left (checked in simulation, first layer stays solved): `U' L' U' L U F U F' U'`
  - The `F' U' F U` / `F U F' U'` halves are the opposite trigger done on the front face (turn the cube so that face is on your left or right to see it as a trigger).
- Rescue: if a middle-layer edge is wrong but every top edge has yellow, do the Right or Left Trigger on that slot to free the stuck edge, then insert it normally. (Confirmed by Bo.)

## Step 5: Yellow cross, `F U R U' R' F'`
- No "Kite" name (the old label was wrong).
- Entry patterns: dot (no yellow edges on top), vertical line (hold the line up and down), backwards L (turn the top so the edges sit at 12 and 9 o'clock).
- Same algorithm for each; repeat as needed.
- Done when the top shows a yellow cross (plus sign). From there you may see a fish (one yellow corner) pointing down-left, which leads into Step 6.
- Bo will supply the pattern images later. (Confirmed by Bo.)

## Step 6: Yellow face, Sune `R U R' U R U2 R'`
- Zero or two yellow corners on top: hold a yellow sticker in the upper-right of the face in your left hand.
- One yellow corner (fish): point the fish down and to the left.
- Repeat until the top is all yellow.
- Parked: an audio mnemonic for Sune.

## Step 7: Position the corners, `L' U R U' L U R'` then Sune
- Full move: `L' U R U' L U R'` followed straight away by Sune `R U R' U R U2 R'`.
- The first half alone twists the yellow corners; the Sune second half keeps the top yellow (checked in simulation).
- Hold the face whose corners already match on your left. If none match, do it once, then again.
- No "T-Perm Setup" name (the old label was wrong). (Confirmed by Bo.)

## Step 8: Final ending, edge cycle
- Clockwise: `F2 U R' L F2 L' R U F2`
- Counterclockwise: `F2 U' R' L F2 L' R U' F2`
- Hold the solved face at the back (away from you), then use whichever direction moves the other three edges into place.
- All four edges wrong: do the counterclockwise one once, turn the newly solved face to the back, and do it again.
- Drop the "E-Perm" labels. (Confirmed by Bo.)

## Parked (not in the tutorial for now)
- Chameleon
- Headlights
- Sune audio mnemonic

## Notes
- This file is content only. No code or deploy changes come with it.
- The full algorithm list (Explorer) will be re-added later; the tutorial is the primary product (Bo, 2026-12-05).
