# credits

Lists whose work is in a project: the skills that shaped it, the components that were borrowed, and the media that was used.

```
/design-conductor credits
/design-conductor credits write        (also saves CREDITS.md in the project)
```

## Steps

1. **Skills.** Read the skills and the borrowed pieces from the saved run (`node <skill-dir>/scripts/state.mjs show`), or from the last end summary when there is no saved run. Look up each maker, source and licence in `references/credits.md`. Do not credit from memory; where the file says "not read", say that.
2. **Components.** Read the Borrowed list from the state file or the handoff, and check it against the code: search the source for registry paths, library imports and "from" comments. Add what the list missed.
3. **Media.** List every image, font, sound, video and 3D model that was not made for the project, with its source and licence. Run `node <skill-dir>/scripts/deps.mjs` for the licences of packages, including font packages.
4. **Print the three lists.** Put anything with no licence, an unclear one, or "private use only" at the top, since that is what the user needs to act on.
5. With `write`, save `CREDITS.md` at the project root in the same three sections.

## What it prints

```
Needs attention
- hero-loop.mp4: source unknown, no licence found
Skills
- impeccable, by Paul Bakaus, Apache-2.0
Components
- Spotlight Card, React Bits, MIT with Commons Clause
Media
- Mona Sans, GitHub, OFL-1.1
```

## Why it matters

Credit is owed whether or not a licence demands it, and several licences do demand it: attribution, a copy of the licence, or a notice file. Credit is also not permission. A film score with a credit line is still unlicensed; this command reports that plainly instead of dressing it up.
