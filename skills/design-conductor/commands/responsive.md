# responsive

Checks a page across the sizes and conditions people really use, not only a laptop and one phone.

```
/design-conductor responsive http://localhost:4173
/design-conductor responsive the pricing section
```

## Steps

1. **Run the script across the widths**:

```
node <skill-dir>/scripts/check-page.mjs <url> --widths 320,390,768,1024,1440,1920
```

   It saves a screenshot per width and reports sideways overflow, small tap targets and page height at each.
2. **Look at every screenshot.** The script catches overflow; it does not catch a layout that technically fits and looks abandoned. At each width check:
   - Does the first screen still show the headline and the main action?
   - Does anything collide, overlap the nav, or get cut off?
   - Is there a card with a blank middle, or a long dead gap?
   - Is line length readable (roughly 45 to 75 characters for body text)?
3. **Check the conditions the script cannot**, in the browser:
   - **Between the breakpoints.** Drag the width slowly from 320 to 1440 once. Layouts break at 600 or 900 far more often than at the named sizes.
   - **200% zoom** at desktop width. Text reflows, nothing needs sideways scrolling.
   - **Phone on its side**: 844 by 390. Fixed headers and full-height heroes eat the whole screen.
   - **Very wide**: 2560. Content has a maximum width; backgrounds do not stop in the middle.
   - **Long text**: swap in a heading twice as long and a button label three times as long (or a longer language). Nothing overflows its box.
   - **Large text**: the browser's default font size raised to 20px. Sizes in `rem` follow; sizes in `px` do not.
4. **Report by width**, worst first, then fix what the user picks. Fix the cause (a fixed width, a missing wrap, an absolute position), not the symptom at one size.

## What it prints

```
320   FAIL  nav wraps to three rows; hero button cut off
390   pass
768   FAIL  two-column grid leaves a blank cell
1024  pass
1440  pass
1920  pass
200% zoom: pass | landscape phone: hero taller than the screen | long text: pricing button overflows
```

## Limits to respect

- No device-specific hacks. If a width needs its own rule, it is a breakpoint and belongs with the others.
- Tap targets of 44px apply at every touch width, tablets included.
