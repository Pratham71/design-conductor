# Step 3: load skills

## 3. Load skills for the step

There are far more design skills installed than fit usefully in context at once, and several of them disagree with each other. Load a skill at the moment its step begins and say in a few words why. Loading everything up front buries the task under rules that mostly do not apply.

A loaded skill cannot be unloaded: its whole text stays in the conversation until the harness summarises it, and the large ones run to several thousand words each. So loading is the most expensive thing this skill does, and it is spent with care:

- Before the build: one taste skill, plus one motion skill or one data skill when the brief calls for it. Three at most.
- A family's members are loaded one at a time, as the work reaches them. `gsap-scrolltrigger` for a pinned section does not need the other seven GSAP skills.
- The audit family is loaded when step 10 begins, not before.
- A skill already loaded in this conversation is not loaded again. After the conversation has been compacted, reload only what the current step needs; the saved state lists what was loaded.
- When one rule or one table from a skill is all that is needed, and the skill is on disk, read that part of its file instead of loading the whole skill.

Load a skill by invoking it by name (the Skill tool in Claude Code, the equivalent in other harnesses). Deciding which skill fits is not the same as loading it: the rules only reach the work once the skill's text is in context. After loading, print the `Skills loaded:` line so the user can see what is shaping the work, and save it: `node <skill-dir>/scripts/state.mjs step 3`, then `node <skill-dir>/scripts/state.mjs add skills "name (role)"` with one argument per skill.

How to read the inventory:

- A name ending in `*` is a **family**: a parent skill and its members or sub-commands. Load the members the step calls for. Audit and polish work is the exception: there, pull the full family so nothing in the review is missed.
- No setup has every skill listed here. `/design-conductor doctor` says which are installed on this machine and gives the install command for the rest. A skill installed with the `skills` CLI sits in `~/.agents/skills/<name>/` even when it is not linked into the current harness; if one cannot be invoked by name, read its `SKILL.md` from there.
- **The core set** is three skills: one taste skill (`frontend-design`), `impeccable` for the audit, and one motion skill (`motion-design`). With those the whole flow runs. With none of them the conductor still works as a process (intake, concept, scouting, relay, finish checks), but the design rules come from the model's defaults, so say that once at the start and offer the install commands from the doctor.

### Which skill

Start from the quick map in `SKILL.md`. When the job is not on it, read the matching group of the inventory, not the whole of it: `node <skill-dir>/scripts/ref.mjs skills` lists the groups (direction and taste, UX, audit, the Design plugin, components, design system and brand, motion, video, data and diagrams, process), and `node <skill-dir>/scripts/ref.mjs skills "Motion"` prints one.

Two rules of thumb:

- **One taste skill per task.** The taste skills overlap and contradict each other on purpose (different authors, different opinions). Pick the one that matches the job and follow it; mixing two produces mush. If the user names one, use that one. Audit families are the opposite: there, more coverage is the point.
- **Missing skills are not blockers.** Not every harness has every skill. If one is not installed, carry on with the nearest alternative from its table, or use `find-skills` to locate a replacement, and mention it once. Installing a skill changes the user's setup, so offer the command from the doctor and let them run it or say yes.

The user's direct instructions and the project's own files outrank any loaded skill.

Next: `flow/scout.md`.
