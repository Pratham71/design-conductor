# record

Writes down the design as it now stands, so the next session, the next person and the next audit start from it instead of guessing. Two files:

- `DESIGN.md` at the project root: the system. Tokens, type, spacing, motion, components, and the reasons.
- `.design-conductor/choices.md`: the deliberate choices that look like mistakes. Audits read it and stop flagging them.

```
/design-conductor record
/design-conductor record choices        (only the deliberate choices)
```

## Steps

1. **Read the code, not the intentions.** Pull the values that are actually used: colour tokens, font families and the sizes in use, spacing steps, radii, shadows, durations and easings, breakpoints. Where the code uses a value that is not a token, note it as drift.
2. **Read the run**: the brief, the concept, the palette that was picked and where it came from, the components that were borrowed.
3. **Write or update `DESIGN.md`.** If one exists, change only what is out of date and keep the rest; it may hold decisions made by other people.

```markdown
# Design

## Concept
The four-line block.

## Colour
| Role | Token | Value | Use |
Where the palette came from. Contrast results for text and controls.

## Type
Families, the scale in use, weights, line heights. What each size is for.

## Space and shape
Spacing steps, radius scale, shadow style, grid and breakpoints.

## Motion
Durations and easings as named values, what each is for, and the reduced-motion behaviour.

## Components
Each one: purpose, variants, states, and where it came from if borrowed.

## Rules
The few rules that keep it coherent ("one accent per screen", "no centred body text").

## Drift
Values in the code that are not tokens yet.
```

4. **Ask about deliberate choices**, then write `choices.md`. One question: "What here is on purpose, that a reviewer might call a mistake?" Add what the brief and the conversation already made clear.

```markdown
# Deliberate choices
- Hard 4px shadows with no blur. The brand is pixel-art; soft shadows are wrong here.
- Body text at 14px in the dashboard. Density was asked for; contrast still passes.
```

5. Show what was written and where.

## Why both files

`DESIGN.md` says what the design is. `choices.md` says which rules it breaks on purpose. Without the second, every audit reports the same "problems" again, and the user stops reading audits.

## Limits to respect

- A choice that fails accessibility (contrast, target size, motion with no reduced path) can be recorded, but it is still reported by audits, once, as a known exception. Being deliberate does not make it pass.
- No secrets and no private notes in either file; both may be committed.
