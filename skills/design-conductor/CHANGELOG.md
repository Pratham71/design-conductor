# Changelog

## 0.3.2 - 2026-12-27

Three more fixes in `scripts/state.mjs`, from a review of 0.3.1.

- Saving into a run this machine does not own no longer marks it as owned. Only `init` (a new run) and `adopt` do; `add`, `set`, `done`, `checks` and `step` on such a run save the line and say it is still not this machine's own.
- The saved run is printed after its `Origin` line, between marks that carry a code made for that one printout, so a line inside the file cannot close the block early. Lines read from the file are flattened and cut the same way as lines being saved.
- `--file` reads only a plain file of 64 KB or less, inside the project or the system temp folder, and never through a link.

## 0.3.1 - 2026-12-27

Security fixes in `scripts/state.mjs`, from a review of 0.3.0.

- A saved run is printed as a record between two marks, with an `Origin` line saying whether this machine saved it. A `state.md` that came with a repository, or changed outside the script, is not continued without asking, and its saved dev command and address are not used without asking. `state.mjs adopt` records a run as this machine's own after a yes.
- Text from a page, a project file or a tool result is passed with `--stdin` or `--file` instead of on the command line, so a shell cannot run part of it. `init`, `set`, `add`, `done`, `checks` and `note` take both flags. Stored lines lose control characters and are cut at 500 characters.
- The script refuses to read or write through a link, checks that `.design-conductor` resolves inside the project, and saves by writing a new file and renaming it.
- `SECURITY.md`: what the scripts read and write, and how to report a problem.

## 0.3.0 - 2026-12-25

Added

- `scripts/state.mjs`: the run is written to `.design-conductor/state.md` as it happens (step, skills loaded, pages opened, picks, what was turned down, what was borrowed, done, left, what the user corrected, the last finish checks) and read back in one call. Finished runs are archived to `runs/`.
- `~/.design-conductor/notes.md`: what a run learns about a site or component, kept outside the skill so an update does not erase it.
- `references/memory.md`: every saved file, what to save when, the life of a run, which source wins when two disagree, size limits, and what never goes in.
- `scripts/ref.mjs`: reads one section of a reference file instead of the whole file.
- A `states` finish check, and states for marketing pages in the build step.
- `profile tidy`.

Changed

- `SKILL.md` is now a map of about 2,200 words (it was about 8,000). The ten steps moved to six files in `flow/`, each read when its step begins; the skill inventory is in `references/skills.md` and the full command table in `references/commands.md`.
- Skills are loaded more sparingly: a family's members one at a time, the audit family only at step 10, nothing twice.
- The catalog and the site list are read by section.
- After the conversation is compacted, the run is reloaded from disk instead of being rebuilt from memory or asked for again.
- Corrections to the skill's notes on a site go to `notes.md`; `refresh` and `add-site` remain the commands that edit the skill's own files.

## 0.2.0 - 2026-12-23

Added

- 29 commands, each in `commands/`: quick, brief, concept, scout, mocks, palette, fit, showpiece, assets, copy, states, audit, refine, responsive, findability, compare, score, status, resume, record, profile, handoff, credits, deploy, setup, doctor, trends, refresh, add-site.
- Check scripts with no dependencies: `check-page.mjs` (weight, tap targets, overflow, reduced motion, focus, screenshots), `lighthouse.mjs`, `deps.mjs`, `score.mjs`, `doctor.mjs`.
- Saved state: a brief, run state, deliberate choices and scores in the project's `.design-conductor/`; preferences and a taste profile in `~/.design-conductor/`.
- Finish checks for phone layout, page weight, media licences and numbers that must agree; Lighthouse floors.
- A media rule: no film scores, released songs or film and game material without a licence.
- The Design plugin's seven skills, each with its place in the flow.
- `pack.mjs`, which builds one tree that installs as a skill or as a plugin.
- Catalog entries for GSAP, Motion, Anime.js, vgpu, getdesign.md, awwwards, HorizonX, Craftwork and Codrops re-read from the live sites.

Changed

- Personal preferences moved out of the skill into `~/.design-conductor/preferences.md`.
- Machine-specific markers removed; the doctor reports per machine.
- The `Skills loaded:` line and the `Concept:` block are gates: no project file is written before both are printed.
- The end summary always has all eight lines.
- Intros may run longer than three seconds on pages where the journey is the product.

## 0.1.0 - 2026-12-11

- First version: the ten-step flow, the skill inventory, the reference sites and component catalog, techniques, findability and credits.
