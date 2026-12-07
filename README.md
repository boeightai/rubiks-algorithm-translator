# Way of the Cube

Learn to solve a Rubik's Cube using Bo's visual notation system.

## What This Is
A public tutorial site ([wayofthecube.com](https://www.wayofthecube.com), hosted on Vercel) teaching Bo's beginner method.

The product is NOT the algorithms — it is Bo and Hailey's visual notation system: gray 3x3 cube images with black arrows overlaid, so learners read moves visually instead of decoding clockwise/counterclockwise letters. Many learners cannot intuit letter flipping; arrows sidestep that.

## The North Star (non-negotiable)
- Every tutorial screen must make arrow notation visually prominent.
- Traditional notation is shown alongside for learners who want it, but arrows are primary.
- Never demote arrows to a footnote.

## The 8-Step Method (locked)
Source of truth: [`docs/METHOD.md`](docs/METHOD.md).

1. **Daisy + flipper:** `F U' R`.
2. **White cross:** match the side color, two turns, four matching edges.
3. **First-layer corners:** Right Trigger `R U R' U'` and Left Trigger `L' U' L U` (Bo's 4-move, NOT WIRED's 3-move); both corner cases shown.
4. **Second-layer edges:** no-yellow top edge, align front, `U`/`U'` prefix, trigger, cube rotation, opposite trigger restores; rescue trigger for stuck edges when the top has only yellow edges.
5. **`F U R U' R' F'`:** dot / line / backwards-L entries; cross / fish-down-left completions. NOT called Kite. Pattern images pending from Bo.
6. **Sune `R U R' U R U2 R'`:** with two holds. Sing-song mnemonic parked.
7. **`L' U R U' L U R'` then Sune:** matching-corners face on the left. NOT called T-Perm Setup.
8. **Two edge-cycle algorithms:** solved face to the back.

**Parked for V3/V4:** Chameleon, Headlights, Sune audio.

## V2 Site Decisions (locked)
- The tutorial is the primary landing page.
- The full algorithm list is hidden, not deleted, for a future directory version.
- MVP = a public-ready site teaching the full solve with visual notation.
- The shop may exist as a non-transacting UI only. No payments, pricing, taxes, shipping, domains, or spend without Bo's yes.
