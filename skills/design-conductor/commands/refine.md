# refine

Looks at what was built next to what it was meant to be, and closes the gap. One pass of building rarely lands the design; this is the second and third pass, done on purpose instead of hoped for.

```
/design-conductor refine
/design-conductor refine the hero against the mock
/design-conductor refine 2 rounds
```

Three rounds at most. After that the returns are small and the user's eye is the better tool.

## Each round

1. **Put them side by side.** Screenshot the built page (`node <skill-dir>/scripts/check-page.mjs <url>` saves one per width) and open the target next to it: the chosen mock, the references on the `Draws on:` line, or the picked components on their own pages.
2. **Name the gaps, at most five, largest first.** Be specific and visual:
   - "The hero headline is 48px; the mock's reads at about 80px and carries the page."
   - "Sections are separated by the same 96px everywhere; the reference alternates tight and loose."
   - "Cards have three different corner radii."
   Vague gaps ("needs more polish") cannot be fixed. If a gap cannot be pointed at, it is not one yet.
3. **Check each gap against the brief and `.design-conductor/choices.md`.** A difference the user chose is not a gap.
4. **Fix them**, largest first, in the project's own tokens.
5. **Look again** at the same widths and say what changed. If a fix made something else worse, undo it and say so.

## When to stop

- The remaining gaps are matters of taste: ask the user instead of guessing.
- A round changed nothing a person would notice.
- Three rounds are done.

## At the end

Rerun the finish checks the changes touch and print the line. Say what is still different from the target and why it was left.

## Limits to respect

- Refining toward a reference means closing a gap in quality, not copying the reference. Its layout idea, rhythm and scale are fair to learn from; its assets, text and exact composition are not.
- Do not add new sections or features. That is a build, and the user should be asked.
