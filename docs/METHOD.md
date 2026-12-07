# Bo's Beginner Method — The Eight Steps (Locked Spec)

This is the final full solve. Some steps contain more than one algorithm.

## STEP 1 — Daisy & Daisy Edge Flipper
- Build four white edges around the yellow center, white stickers on top (the "daisy").
- Algorithm: `F U' R`. It flips a wrong-facing white edge without knocking out the petals you already have.
- Status: CONFIRMED.

## STEP 2 — White Cross
- Take each daisy petal and turn the top until its side color matches that face's center.
- Turn that face twice to seat the white edge on the bottom, with its side color matching the center.
- Done = at minimum, four white edges on the bottom, each matching its center.
- This is the reverse of the daisy.
- This card does not exist on the live site yet; it is new content.

## Step 3: First-layer corners
- Right Trigger: `R U R' U'`
- Left Trigger: `L' U' L U`
- Bo uses the 4-move triggers, not WIRED's 3-move `R U R'` / `L' U' L`.
- Show both corner cases: white sticker facing right (use the Right Trigger) and white sticker facing left (use the Left Trigger). Repeat the trigger until the corner drops in with white on the bottom. (Confirmed by Bo.)

## Step 4: Second-layer edges
1. Find a top-layer edge with no yellow sticker. Turn the top until its front color matches the front center. Read whether its top color is on the right or the left.
2. Do one U turn as a prefix: `U` if the top color is on the right, `U'` if it is on the left.
3. Then do the matching trigger: Right Trigger `R U R' U'` or Left Trigger `L' U' L U`.
4. The trigger pops out the bottom corner. Rotate the cube to bring that face around (the cube rotation is part of the sequence), then run the opposite trigger to restore the first layer. That completes one corner and its first two layers.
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

## V2 Tutorial UI/UX — Locked Rough Shape (2026-12-07)

### North Star
The product is not the algorithms — it is Bo and Hailey's visual notation system: gray 3x3 cube images with black arrows overlaid, giving a visual way to read algorithms without traditional notation.

Many learners (like Bo) cannot intuit clockwise/counterclockwise letter flipping; arrows sidestep that. Arrows must always be visually prominent and easy to read.

There are 33 arrow images (one per move: R L U D F plus wide moves Rw Lw Uw Dw Fw and slice M, each with prime and 2 variants) in `public/images/moves`, mapped by `moves.json`. No B-face images because no algorithm uses B.

### Layout Principle
People read left to right. Each tutorial step screen flows:
- **LEFT — starting pattern image(s):** what to look for to recognize this step. May be one or multiple images.
- **MIDDLE — the solve:** visual notation arrow images paired with traditional notation letters, aligned together. Pairing may aid memorization via emerging patterns (fine-tune later).
- **RIGHT — completed/done-state image(s):** what the cube must look like to finish the step. May be one or multiple.

The cube viewer sits with the solve.

### Screen Element Checklist (every tutorial step page)
1. **Starting pattern image(s):** the pattern the solver recognizes to run this step; one or more images; labeled "Pattern to Look For".
2. **Ending/done-state image(s):** what the cube looks like when the step is complete; one or more images.
3. **Visual notation + traditional notation, paired and aligned:** arrow images with their letters and move numbers in one row; both systems shown together so learners can use either and the visual system helps memorize the traditional one; trigger moves color-grouped in the row; active move highlighted in sync with the cube.
4. **3D cube viewer:** accurate to the step, shows the primary case, play/pause/replay and move counter as on the live site; looping is optional (toggle later), play-pause is the base.
5. **Written instruction text:** real step instructions rendered on screen (today only "Watch the cube, then follow the move cards below" shows and the saved description never renders).
6. **Tips section.**
7. **Holding guide:** how to orient the cube for this step.
8. **Step title and number** (e.g. "Lesson 1 of 10").
9. **Navigation:** Next/Previous buttons and progress dots.
10. **Extras already on the live site to keep:** mascot logo, title/subtitle, Full Algorithms List switch, light/dark mode toggle, About button, "Contains [Trigger]" line on relevant cards, fold-open notation key, drag-to-spin cube, loading message.
11. **YouTube video per step:** a human walkthrough video embedded on each tutorial step page showing hands solving that step on a real cube. The 3D viewer and instructions exist, but the human touch is important, especially for kids (Bo).
