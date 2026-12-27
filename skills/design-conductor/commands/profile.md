# profile

Keeps a record of one person's taste: what they picked, what they turned down, and what they keep asking for. The skill reads it at the start of every run, so the tenth run starts from what the first nine taught instead of from zero.

```
/design-conductor profile              (show it)
/design-conductor profile learn        (add what this project taught)
/design-conductor profile forget serif headlines
/design-conductor profile tidy         (shorten it)
```

The file is `~/.design-conductor/profile.md`. It belongs to the user: plain sentences they can read and edit.

## learn

1. Read the saved run (`node <skill-dir>/scripts/state.mjs show`), the brief and this conversation. The run's `Learned` and `Turned down` lines are the evidence that was written down as it happened; start from them.
2. Pull out what the user actually decided, with the evidence:
   - **Picked**: components, palettes, mocks, references they chose.
   - **Turned down**: what they rejected, and the reason if they gave one.
   - **Corrected**: anything they asked to be changed after it was built.
   - **Said outright**: preferences stated in their own words.
3. Look for a pattern across this and earlier entries. One pick is an event; the same choice three times is a preference.
4. **Show what would be added and ask before writing.** A profile that records a guess as a fact steers every later run wrong.

## tidy

The top three sections are read at the start of every run, so the file is kept short on purpose.

1. Merge lines that say the same thing, keeping the count of projects.
2. Where a newer line contradicts an older one, keep the newer and drop the older.
3. Under "By project", keep the last ten. Fold older entries into the patterns they support, then remove them.
4. Aim for under about 40 lines across "Holds across projects", "Leans" and "Turned down".
5. Show the before and after and ask before writing.

## The file

```markdown
# Taste profile
Updated: 2026-12-23

## Holds across projects
- Prefers square corners and hard shadows to soft ones. (3 projects)
- Wants to choose the palette from options every time.

## Leans
- Dark themes for product UI, light for marketing pages. (2 projects)

## Turned down
- Purple-to-blue gradients, 2026-12-11: "looks like every AI site".

## By project
### Booking page, 2026-12-23
- Picked: ...
```

## How the skill uses it

- A "Holds across projects" line is a default: applied without asking, and mentioned once ("square corners, per your profile").
- A "Leans" line shapes which option is offered first. It is still an option.
- Only "Holds across projects", "Leans" and "Turned down" are read at the start of a run. "By project" is history, read by this command alone.
- Neither overrides the brief. A project that needs soft corners gets them, and the profile notes the exception.
- The user's words in the current conversation always win over the file.

## Limits to respect

- Taste only. No personal details, no client names the user would not want written down, nothing about anyone else.
- Never infer a preference from one data point and write it under "Holds".
