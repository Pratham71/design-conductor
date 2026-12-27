# status

Says where a piece of work stands. Read-only.

```
/design-conductor status
```

## Steps

1. Run `node <skill-dir>/scripts/state.mjs show`, and read `.design-conductor/brief.md`. If neither exists, say there is no saved run here and suggest `brief`. Finished runs are listed in `.design-conductor/runs/`.
2. Check the files against reality in two quick ways: does the project still contain what the state says was built, and is anything in the working tree newer than the state file? If they disagree, say so; the project is right and the file is stale.
3. Print the summary below and stop.

## What it prints

```
Brief: a booking page for a climbing gym (updated 2026-12-23)
Concept: one line
Step: 8 of 10, build
Done: intake, skills, concept, scouting (9 pages), picks, palette
Picks: hero from React Bits `aurora`, pricing from 21st.dev, ...
Turned down: 3 (the tiered pricing table, two palettes)
Left: testimonials section, findability, audit
Last finish checks: none yet
Scores: 2 runs recorded, last on 2026-12-22
```

Keep it to what is in the files. This command does not guess, re-scout or re-check; `audit` and `score` do that.

## Next

`resume` to carry on from where it stopped.
