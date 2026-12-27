# palette

Colour options to choose from, shown on real UI. It ends with the user's pick, and writes tokens into the project only after that.

```
/design-conductor palette for a legal-tech dashboard, trustworthy but not navy
/design-conductor palette from https://example.com
/design-conductor palette from this logo, light and dark
```

## Steps

1. **Read what is there.** The project's existing tokens, logo and brand file, and the preferences file. An existing palette is the starting point, not something to replace: ask whether they want it extended, adjusted or replaced.
2. **Find the anchor.** Every option is anchored in something real, and says what. In order of preference: the existing brand or logo, a reference the user named (open it and read its colours from the live page), a matching design system on getdesign.md, the subject matter itself (materials, photography, the physical world the product lives in), or a curated palette from `ui-ux-pro-max` picked for the product type. A palette that comes from nowhere looks generated, which is the thing to avoid.
3. **Build two or three options that differ in character**, not three tints of one idea. For each: one dominant hue family, neutrals tinted slightly toward it, one accent used sparingly, and the state colours (success, warning, error) kept distinct from the accent.
4. **Give every colour a role.** Background, surface, text, muted text, border, accent, accent text, and the states. In light and dark if both are needed.
5. **Check contrast before showing anything.** Body text and controls at WCAG AA (4.5:1 for text, 3:1 for large text and for the edges of controls). Compute it; do not judge it by eye. Fix failures first, so no option is shown that cannot be used.
6. **Show them rendered.** Write one self-contained HTML file with the options side by side, each applied to the same small piece of real UI: a heading, a paragraph, a primary and a secondary button, an input, a card and one status message, using the project's own font if it has one. Open it in the browser. Hex codes in a list cannot be judged.
7. **Say which you would pick and why, then ask.**

## What it prints

```
Option A, "Slate and signal": from the existing logo
  background #...  surface #...  text #...  muted #...  border #...  accent #...
  Contrast: text 12.4:1, muted 5.1:1, accent on background 4.7:1
Option B, ...
My pick: A, because ...
```

## After the pick

Save the pick with its values, and what was turned down, to the run: `node <skill-dir>/scripts/state.mjs add picks "Palette: <name> - <anchor> - bg #... text #... accent #..."`.

Ask before writing tokens. Then add the palette to the project the way the project already holds colours: CSS variables, the Tailwind theme, or a tokens file. Name tokens by role (`--color-surface`), not by look (`--color-light-grey`), so a later change of colour does not make the names lie. Delete the preview file unless the user wants to keep it.

## Limits to respect

- One accent for the whole page or product. If the brief seems to need two, that is usually a state colour being mistaken for an accent.
- No pure black or pure white as the base; both flatten depth.
- If the user asks for a combination that is widely seen as a generated-looking default (purple to blue gradients, neon on near-black), build it properly and say once that it is common, so the choice is informed.
