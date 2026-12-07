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

## STEP 3 — First Layer Corners
- Right Trigger: `R U R' U'`
- Left Trigger: `L' U' L U`
- Bo's 4-move triggers, not WIRED's 3-move.
- Repeat the trigger until the corner drops in.
- Show both corner pattern cases: the right-trigger case and the left-trigger case.
- Holding guide: none yet.

## STEP 4 — Second Layer Edges
1. Find a top-layer edge with no yellow. Align its front color to the front center. Read whether its top color is on the right or the left.
2. Prefix `U` if right, `U'` if left.
3. Then do the matching trigger.
4. The trigger pops the bottom corner. Rotate the cube, then the opposite trigger restores the first layer, completing one corner and its first two layers.
- The cube rotation is part of the sequence.
- Rescue: the Right or Left Trigger frees a stuck edge when the top has only yellow edges.

## STEP 5 — Yellow Cross, `F U R U' R' F'`
- Run it multiple times.
- Three entry patterns:
  - Dot: no yellow edges, just the center.
  - Line: two yellow edges straight through the center. Hold it vertically.
  - Backwards L: edges at 12 and 9 o'clock.
- Completion patterns, moving to Sune: the yellow cross (plus sign), or the fish pointing down-left (reorient the top until it points down-left).
- Pattern images for Steps 5 and 6 are still to come from Bo.
- NOT called Kite.

## STEP 6 — Sune, `R U R' U R U2 R'`
- Zero or two yellow corners on top: hold the cube with a yellow sticker in the upper-right of the face, in your left hand.
- Exactly one yellow corner: the top looks like a fish. Turn the top until the fish points down-left.
- Same Sune either way. Repeat until the top is all yellow.
- Sing-song audio mnemonic: parked for later.

## STEP 7 — `L' U R U' L U R'` then Sune
- `L' U R U' L U R'` immediately followed by Sune `R U R' U R U2 R'`.
- Keeps the top yellow and swaps the corners.
- Matching-corners face on the left.
- If no corners match, do LURULUR once, then again.
- NOT called T-Perm Setup.

## STEP 8 — Final Ending
- Clockwise: `F2 U R' L F2 L' R U F2`
- Counterclockwise: `F2 U' R' L F2 L' R U' F2`
- Solved face toward the back.
- Use whichever direction (clockwise or counterclockwise) moves the other three edges the way they need to go.
- All four edges wrong: run counterclockwise once, turn the newly solved side to the back, run again.

## Parked
- Chameleon (V3/V4)
- Headlights (V3/V4)
- Sune audio mnemonic

## Notes
- This file is content only. No code or deploy changes come with it.
- The full algorithm list (Explorer) will be re-added later; the tutorial is the primary product (Bo, 2026-12-05).

## V2 Site-Level Decisions (Locked 2026-12-07)
- The tutorial is the primary landing page of wayofthecube.com.
- The full algorithm list is hidden/not displayed but NOT deleted (kept in code for a future version).
- MVP goal: a public-ready site that teaches anyone to solve the Rubik's Cube using Bo's method with the visual notation system.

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

## V2 UI/UX Discussion Record (2026-12-07)

### Daisy Card Audit (live site)
**Has:**
- 2 starting pattern images: a photo with the problem edge circled in red, and a flat top-down diagram.
- 3 arrow images (`F`, `U'`, `R`) with letters and move numbers.
- Title "Daisy Edge Flipper" with "Lesson 1 of 10".
- Next/Previous buttons and 10 progress dots.
- Highlighted active move, synced with the cube.
- Play/pause/replay and move counter (plays once, no loop).
- "Pattern to Look For" label.
- Fold-open notation key.
- Drag-to-spin cube.

**Missing:**
- Done-state image.
- Real written instruction (only the "Watch the cube" caption shows; the saved description never renders).
- Tips.
- Holding guide.

**Decisions:**
- Play-pause is the base; loop is an optional toggle later.
- Bo's main gap right now: the final/done image.

### Screen Element Checklist Rationale
1. **Starting pattern image(s):** labeled "Pattern to Look For"; one or more images showing what the solver recognizes to run the step.
2. **Ending/done-state image(s):** one or more, showing the cube when the step is complete.
3. **Visual notation + traditional notation:** arrow images paired with traditional letters and move numbers in one aligned row. Both systems together so learners can use either; the visual aids memorizing the traditional. Trigger moves color-grouped; active move highlighted in sync with the cube.
4. **3D cube viewer:** shows the primary case, with play/pause/replay and move counter; looping optional.
5. **Written instruction text:** rendered on screen.
6. **Tips section.**
7. **Holding guide:** for cube orientation.
8. **Step title and number.**
9. **Navigation:** Next/Previous plus progress dots.
10. **Extras kept from the live site:** mascot logo, title/subtitle, Full Algorithms List switch, light/dark toggle, About button, "Contains [Trigger]" line, fold-open notation key, drag-to-spin, loading message.
11. **YouTube video per step:** human walkthrough with hands on a real cube, because the 3D viewer and instructions exist but the human touch helps, especially kids.

### Layout Principle (discussion)
- Left-to-right reading flow: starting patterns on the LEFT, the solve (paired notation + cube viewer) in the MIDDLE, done-state on the RIGHT.
- Arrows must be visually prominent, not a footnote.
- Proportion fine-tuning is future work.

### Site-Level Decisions (discussion)
- The tutorial is the primary landing page.
- The algorithm list is hidden, not deleted (future directory version).
- MVP goal: a public-ready site teaching the full solve with the visual notation.

### Backlog — V3/V4
- Chameleon and Headlights stuck cases.
- Sune sing-song audio mnemonic media.
- Pattern images for Steps 5-6, supplied by Bo.
- Full algorithm directory with visual notation.
