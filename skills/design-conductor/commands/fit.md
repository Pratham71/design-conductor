# fit

Takes one borrowed component and makes it belong to the project. A component pasted in with its own sizes, corners, colours and font looks pasted, and that is most of what makes a page look assembled rather than designed.

```
/design-conductor fit https://reactbits.dev/components/spotlight-card into the pricing section
/design-conductor fit src/components/ui/marquee.tsx
```

## Steps

1. **Read the project's language**: tokens or theme, radius scale, spacing scale, fonts, shadow style, motion values, and `DESIGN.md` or `.design-conductor/choices.md` if they exist. Detect the stack; if the component needs React and the project is not React, stop and say so before installing anything.
2. **Save a dependency baseline**: `node <skill-dir>/scripts/deps.mjs --save`.
3. **Bring the component in** the way its source says (registry command, copy, download). Ask before running an install command. Check the fitting notes on this library first: `node <skill-dir>/scripts/ref.mjs catalog "Fitting notes"` and `node <skill-dir>/scripts/state.mjs notes "<library>"`.
4. **Strip its own look and give it the project's.** Go through these, in order:
   - Fixed sizes: replace with the layout's own sizing so it fills its cell.
   - Corner radius, borders, shadows: the project's scale, not the library's.
   - Colours and gradients: tokens only. No hex codes left from the source.
   - Font, weights and letter spacing: the project's.
   - Motion: durations and easings from the project; a reduced-motion path if it has none.
   - Props that switch off baked-in effects (glow, spotlight, intro animation) when they fight the brand.
5. **Look at it in place** at desktop and 390px, in light and dark if the project has both. Compare it with its neighbours: same radius, same shadow, same text sizes.
6. **Check what came along**: `node <skill-dir>/scripts/deps.mjs`. Report packages added, their size and licence. A component that brings a large library for one effect is worth a second thought; say so.
7. **Record it**: `node <skill-dir>/scripts/state.mjs add borrowed --stdin` with `<name> - <source link> - <licence>`, and `node <skill-dir>/scripts/state.mjs note --stdin` with `<component>: <lesson>` when the component taught something (a prop that matters, a size it forces, a place it breaks).

## What it prints

```
Fitted: Spotlight Card (React Bits, MIT with Commons Clause) into Pricing
Changed: fixed 300x400 size removed, radius 24 to 0, gradient surface to --surface, glow off
Added packages: none
Looked at: desktop and 390px, light and dark
```

## When it does not fit

If the component fights the brand after all that (its whole idea is a look the project does not have), say so and offer to rebuild the behaviour from scratch in the project's own style. Taking the idea is always allowed; shipping a component that never belonged is the worse outcome.
