# audit

Checks something that already exists: a page, a screen, a running local site or a live URL. It reports first and changes nothing until the user says which findings to fix.

```
/design-conductor audit http://localhost:5173
/design-conductor audit src/pages/Pricing.tsx
/design-conductor audit the dashboard, accessibility only
/design-conductor audit --fix
```

`--fix` means: after the report, fix everything marked small without asking, and ask about the rest.

## Steps

1. **Find the target and open it.** A URL is opened as it is. For a file or a section, start the project's dev server (or ask how) and open the page that shows it. An audit from source alone misses most of what matters, so if the page cannot be opened, say so and label the report "from code only".
2. **Ask what is deliberate.** One question: "Anything here that is on purpose and should not be flagged?" Brands break rules deliberately (hard shadows, tiny type, one loud colour), and an audit that keeps reporting them is noise. Read `DESIGN.md`, `.design-conductor/choices.md` or a brand file if the project has one; what is recorded there as deliberate is not asked about again.
3. **Load the audit skills and print the line.** `impeccable` (`critique`, then `audit`), `design:accessibility-review` for anything public, `design:design-critique` for a second read on usability and hierarchy, `transitions-polish` if there is motion, and the 21st `check` tool on the UI code. With none of those installed, run the finish checks alone and say the deeper review was not available.
4. **Look.** Desktop and 390px wide. Hover, focus, reduced motion. Scroll the whole page once, and click every control once.
5. **Run the finish checks** from `flow/finish.md`, every one, and print the line. Save it with `node <skill-dir>/scripts/state.mjs checks "<the line>"` when the project has a saved run. For a public page, also run the pre-ship checks in `references/findability.md`.
6. **Report**, then stop.

## The report

Lead with the verdict in one or two sentences: is it fit to ship, and what is the most serious thing wrong. Then:

```
Skills loaded: impeccable (critique, audit), design:accessibility-review (WCAG)
Finish checks: focus pass | reduced motion fail (...) | ... 

| # | Severity | What | Where | Fix | Size |
|---|---|---|---|---|---|
| 1 | Blocks shipping | Form has no error state | Waitlist form | Inline message under the field, focus moves to it | Small |
```

- **Severity** is one of: blocks shipping, should fix, polish. Order the table by it.
- **Where** is something the user can find: a section name, a control, a file and line.
- **Size** is small (minutes, one place) or large (touches layout, content or several files).
- Things the user said are deliberate go in one line at the bottom, not in the table.
- Say what was not checked and why. The agent cannot hear sound, use a screen reader or hold a phone, so list those under "For you to check".

Keep it to what would change a decision. Twelve findings the user will act on beat forty they will skim.

## Fixing

Ask which findings to fix, by number. Fix those and nothing else. After fixing, rerun the checks the fixes touch and print the `Finish checks:` line again, so the before and after can be compared.
