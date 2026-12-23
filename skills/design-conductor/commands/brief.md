# brief

Writes down what is being made, without building anything. The brief is what every later command and every later session reads first, so a closed chat or a compacted conversation does not lose it.

```
/design-conductor brief a booking page for a climbing gym
/design-conductor brief            (show or update the current one)
```

## Steps

1. If `.design-conductor/brief.md` exists, show it and ask what to change. Do not start over.
2. Otherwise run the intake from step 2 of `SKILL.md` in one batch, dropping anything the project or the request already answers.
3. Write the file, show it, and ask whether anything is wrong.

## The file

```markdown
# Brief
Updated: 2026-12-23

## What and who
What is being made, for whom, and the one thing it has to achieve.

## Feel
Two or three adjectives. Sites they love, sites they cannot stand.

## Choices
- Motion: still | subtle | expressive | showpiece
- Intro: yes | no      Sound: yes | no
- Mocks first: yes | no
- Palette: theirs | options | from a reference
- Freedom: close to references | balanced | your call
- Findability: needed | not needed

## Their own picks
Components, links, screenshots or directions they brought.

## Constraints
Stack, deadline, content that exists, anything fixed.

## Concept
Filled in by step 4 or by `concept`: the four-line block.
```

Keep their words where they gave words. A brief rewritten into design vocabulary stops being theirs, and they stop recognising it.

## Next

`concept` to settle the idea, `mocks` to see directions, or the full flow, which now starts from this file instead of asking again.
