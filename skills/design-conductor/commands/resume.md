# resume

Picks a run back up in a new session, or after the conversation was compacted, without asking the user to explain it all again.

```
/design-conductor resume
/design-conductor resume from the palette
```

## Steps

1. **Read everything that was saved**: `.design-conductor/brief.md`, `state.md`, `choices.md`, the project's `DESIGN.md` if there is one, and the preferences and profile files in `~/.design-conductor/`.
2. **Check it against the project.** Open the built page if one exists. State files go stale; the code is the truth. Note anything that changed since the state was written.
3. **Reload the skills** the state lists for the current step, with the Skill tool, and print `Skills loaded:`. A new session has none of them in context, even though the last one did.
4. **Restate the run in a few lines**: the concept block, the picks, what is done, what is left, and the step you are about to start. Ask one question only if the state and the project disagree in a way that changes what to do next.
5. **Carry on from the next step** of the flow in `SKILL.md`, keeping the brief's choices. Do not re-run intake or re-scout what was already picked.

If the user names a step ("from the palette"), start there, and say which later work that will redo.

## When there is nothing to resume

No brief and no state: say so, look at what the project contains, and offer `brief` to write one from what is already built.
