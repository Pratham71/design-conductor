# doctor

Reports what this machine has and what it lacks. It changes nothing.

## Run it

From any folder, with `<skill-dir>` being the folder this skill was loaded from:

```
node <skill-dir>/scripts/doctor.mjs
```

Flags: `--json` for the same data as JSON, `--write` to also save the report to `~/.design-conductor/doctor.md`, `--strict` to exit with code 1 when the core set is incomplete.

If Node is not installed, say so and stop: nothing else in this skill's tooling works without it.

## What it reports

- **Core set.** `frontend-design`, `impeccable` and `motion-design`. These three are enough to run the whole flow.
- **Every skill in the inventory**, in one of these states:
  - *ready*: can be invoked by name, from the user's skills folder, the project's, or a plugin.
  - *on disk, not linked*: installed with the `skills` CLI but not linked into this harness. The conductor reads its `SKILL.md` by path.
  - *missing*: not on this machine. The report gives one install command per source repository.
  - *cannot verify*: comes from a plugin, the app or an MCP server, which leave nothing on disk to check. Test these by invoking one.
  - *built in* and *part of another skill*: nothing to install.
- **Tools**: Node, npx, git (required); Python, ffmpeg, Blender, Chrome (optional, with what each is for).
- **Preferences file** and the **age of the catalog**.

## What to tell the user

Relay the report in plain words, shortest first:

1. Whether the core set is complete. If not, show the install commands for the missing core skills and nothing else yet.
2. How many of the other skills are missing, grouped by what they are for (taste, motion, video, and so on), not as a wall of names. Offer the commands for the groups the user's work needs. Someone who never makes video does not need the video skills.
3. Tools that are required and absent, then optional ones, each with what it is for.
4. Anything that could not be checked.

Do not install anything from this command. Installing changes the user's setup, so it belongs to `setup`, or to the user running the command themself.

## When the report looks wrong

- A skill shows as missing but can be invoked: it comes from a plugin or a location the script does not know. Say so, and add the location to `scripts/doctor.mjs`.
- A name has "no source recorded": it is in the inventory in `references/skills.md` but not in `scripts/skills.json`. Add it there and to `references/credits.md` in the same change.
