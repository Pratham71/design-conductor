# handoff

Writes the document someone else needs to pick the work up: another developer, a client, or the user in six months.

```
/design-conductor handoff
/design-conductor handoff for the client, non-technical
```

Load `design:design-handoff` if it is installed and print `Skills loaded:`. It carries the spec format for layout, tokens, component props, states and breakpoints.

## Steps

1. **Read what exists**: the brief and state in `.design-conductor/`, `DESIGN.md`, the project's code, and the last `Finish checks:` line. Open the built page.
2. **Ask who it is for.** A developer needs structure and specs; a client needs what was made, how to change the words, and what is still open. Write for one reader.
3. **Write `HANDOFF.md`** at the project root (ask if another place is wanted), with only the sections that apply:

```markdown
# Handoff: <what was built>

## What this is
One paragraph, and the concept in one line.

## Run it
Install, start, build, deploy. The exact commands.

## Where things are
The folders and files that matter, in the order someone would need them.

## Design decisions
Tokens (colour, type, spacing, radius, motion), and the reasons that are not obvious.
Deliberate choices that look like mistakes but are not.

## Components
Each one: what it does, its props or variants, its states (loading, empty, error, disabled).

## Borrowed
| What | Source | Licence | Notes |

## Media
Every image, font, sound, video and model: where it came from and under what licence.
Anything marked "private use only" is listed first.

## Checks
The last Finish checks line, the Lighthouse scores and the page weight.

## Not done
What was cut, what is rough, and what only a person can test.
```

4. **Check it against the code.** Every command in it is one that was run; every file path exists. A handoff with a wrong command costs the reader more than no handoff.
5. Show where the file is and what is in it, in a few lines.

## Limits to respect

- No secrets in it: no keys, tokens or passwords, and no private notes from `.design-conductor/`.
- Names of the skills that shaped the work go in with their makers, from `references/credits.md`.
