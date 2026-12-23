# score

Records the numbers for a run and shows them against earlier runs, so "is this getting better?" has an answer.

```
/design-conductor score                       (measure now, record, and show the history)
/design-conductor score show                  (history only)
/design-conductor score http://localhost:4173 label "after refine"
```

## Steps

1. **Measure**, on a fresh load of the running page:
   - `node <skill-dir>/scripts/lighthouse.mjs <url> --json` saved to a temporary file.
   - `node <skill-dir>/scripts/check-page.mjs <url> --json` saved to a temporary file.
2. **Count the finish checks** from the last `Finish checks:` line: how many failed, how many were not run.
3. **Record it** from the project folder:

```
node <skill-dir>/scripts/score.mjs add --from lighthouse.json --from check.json label="..." failed=1 notrun=2
```

   Add `critique=<score>` when an `impeccable critique` produced one. Give the run a label a person will recognise later ("v1", "after refine", "Opus build").
4. **Show the history** and say what changed since the run before, in a sentence.

The history is `.design-conductor/scores.jsonl` in the project: one line per run, safe to commit.

## Reading the numbers

- A number that got worse after a change is information, not a failure. Say what change caused it and whether it was worth it (a showpiece effect costs performance on purpose).
- Scores vary between runs by a few points. A change of two or three is noise; say so instead of reporting it as progress.
- None of these numbers measures whether the design is good. They catch regressions in the parts that can be measured, and that is all they are for.

## Comparing across projects or models

Use the same brief and the same label scheme, and run `compare` on the two pages. The scores file is per project, so two builds of one brief in two folders have two files; `compare` reads both.
