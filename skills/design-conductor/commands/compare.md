# compare

Puts two things side by side and says how they differ: two versions of a page, two runs of the skill, two models' builds of the same brief, or a built page against the reference it was meant to follow.

```
/design-conductor compare http://localhost:4173 http://localhost:5200
/design-conductor compare the last two runs
/design-conductor compare the hero against https://example.com
```

## Steps

1. **Work out what is being compared**, and say it back in one line.
2. **Measure both the same way.** For each page: `node <skill-dir>/scripts/check-page.mjs <url> --json` and `node <skill-dir>/scripts/lighthouse.mjs <url> --json`. For two recorded runs, read `.design-conductor/scores.jsonl` with `node <skill-dir>/scripts/score.mjs`.
3. **Look at both** in the browser at desktop and 390px, at the same scroll positions: first screen, the middle, the end. Use the screenshots the script saved.
4. **Compare what cannot be measured**, in this order: is there a clear idea, hierarchy on the first screen, type, spacing and rhythm, colour, motion, copy, and the states (hover, focus, empty, error).
5. **Print the table, then the verdict.**

## What it prints

```
                        A (4173)            B (5200)
Concept                 one line            one line
Lighthouse phone        94/100/100          57/100/100
Weight, full pass       6.2 MB              46.8 MB
Tap targets under 44px  0                   6
Reduced motion          pass                pass
First screen            clear CTA           title over a bright image
...
Better at: A is lighter and more usable on a phone; B has the stronger idea.
Worth taking from each: ...
```

End with what is worth taking from each, since the useful answer is rarely "A wins".

## When comparing against a reference

The aim is the gap, not a copy. List the three or four things the reference does that the build does not (density, type scale, how the hero resolves), and say which are worth closing. `refine` closes them.

## Limits to respect

- Same conditions for both: same width, same network state, fresh load. A warm cache on one side makes the numbers meaningless.
- A reference site's code and assets are not taken, only what it teaches.
