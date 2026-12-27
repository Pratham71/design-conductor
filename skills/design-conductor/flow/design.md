# Steps 6 and 7: mocks, palette

## 6. Mocks

Only when the user asked for them in intake.

- Make the directions genuinely different (layout, type, density, mood), not three tints of one idea. Two or three is enough.
- Keep them cheap: static HTML, a design canvas artifact, or Stitch (`stitch-design`) if the harness has it. Real content, not lorem ipsum, since copy changes how a layout reads.
- Show them side by side, name each direction in a few words, and say what you would pick.
- After the user chooses, carry the choice forward exactly; do not drift back to a default while building. Save it so that it survives a long run: `node <skill-dir>/scripts/state.mjs step 6`, `node <skill-dir>/scripts/state.mjs add picks "Mock: <the direction, in a few words>"`, and `add turned-down` for the directions they passed over, with the reason.

## 7. Palette

The user wants to choose colours and does not want AI slop. Slop here means the palettes a model produces when it has nothing to anchor on: purple-to-blue gradients, indigo-on-white SaaS, neon accents on near-black, a rainbow of equally loud colours. They look generated because they come from nowhere.

So anchor every palette in something real, and say what:

- the existing brand, logo or product
- a reference the user named, or a site found while scouting
- a design system from getdesign.md that matches the feel
- the subject matter itself (materials, photography, the physical world the product lives in)
- a curated palette from `ui-ux-pro-max`, picked for the product type

Then build it properly:

- One dominant hue family, neutrals tinted slightly toward it, one accent used sparingly. Restraint reads as intent.
- Define roles, not just swatches: background, surface, text, muted text, border, accent, and the state colours.
- Check contrast for body text and interactive elements (WCAG AA) before showing it, in light and dark if both are needed.
- Offer two or three options that differ in character, and show them rendered on a small piece of real UI, because colours cannot be judged from a list of hex codes.
- Name where each came from and which you would choose. Then the user picks.
- Save the pick with its values, not just its name: `node <skill-dir>/scripts/state.mjs step 7`, then `node <skill-dir>/scripts/state.mjs add picks "Palette: <name> - <where it came from> - bg #... text #... accent #..."`. The palettes they turned down go under `turned-down`. A palette described only as "the warm one" cannot be rebuilt after the conversation is compacted.

Next: `flow/build.md`.
