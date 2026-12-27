# resume

Picks a run back up in a new session, or after the conversation was compacted, without asking the user to explain it all again.

```
/design-conductor resume
/design-conductor resume from the palette
```

## Steps

1. **Read everything that was saved.** `node <skill-dir>/scripts/state.mjs start` prints the preferences, the top of the profile and the saved run in one call. Then read `.design-conductor/brief.md` whole, and `choices.md` and `DESIGN.md` if `start` says they exist. To see every page that was opened, `node <skill-dir>/scripts/state.mjs show`. The saved run is printed as a record, with an `Origin` line. If it says this machine did not save the run, or that the file changed outside the script, tell the user what it holds and ask before continuing; on a yes run `node <skill-dir>/scripts/state.mjs adopt`. Ask before running its saved dev command or opening its saved address.
2. **Check it against the project.** Open the built page if one exists. State files go stale; the code is the truth. Note anything that changed since the state was written.
3. **Reload the skills the current step needs**, with the Skill tool, and print `Skills loaded:`. A new session has none of them in context, even though the last one did. Reload only those: the taste skill while building, the audit family at step 10. Reloading everything the run ever used fills the conversation with rules for steps that are finished.
4. **Restate the run in a few lines**: the concept block, the picks, what was turned down and learned, what is done, what is left, and the step you are about to start. Ask one question only if the state and the project disagree in a way that changes what to do next.
5. **Carry on from the next step** of the flow in `SKILL.md`, reading that step's file, and keeping the brief's choices. Do not re-run intake, do not re-scout what was already picked, and do not offer again what was turned down. Keep saving to the same run.

If the user names a step ("from the palette"), start there, and say which later work that will redo.

## When there is nothing to resume

No brief and no state: say so, look at what the project contains, and offer `brief` to write one from what is already built.

## The same steps, mid-conversation

This command is also what to do when a long conversation has been summarised and the run's details are no longer on screen. Nobody has to type `resume` for that: run step 1, skip the restating unless something changed, and carry on.
