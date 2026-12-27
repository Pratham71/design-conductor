# mocks

Two or three directions to choose between, before any real code. Cheap to make and cheap to throw away, which is the point: it is far easier to react to something on screen than to describe what is wanted.

```
/design-conductor mocks a landing page for a sleep-tracking ring
/design-conductor mocks 2 directions for the onboarding flow
/design-conductor mocks one, to confirm the direction before building
```

## Steps

1. **Read what is there**, then run a short intake: what it is, who it is for, two or three words for the feel, and any site they love or cannot stand. Skip whatever the request or the project already answers.
2. **Load one taste skill and print the `Skills loaded:` line.** The mocks should already carry the rules the build will follow.
3. **Write a concept for each direction.** One line each, plus what a visitor would remember. The directions must differ in kind: layout, type, density, mood. A quick test: if two of them could be described with the same sentence, one of them is not a direction. A useful spread is one safe, one bold, and one that answers the brief from an unexpected side.
4. **Look before drawing.** Open one or two whole-page references per direction on the inspiration sites, in this session, and say what each lends. Skipping this is how three mocks end up as the same template in three colours.
5. **Build them cheaply.** One static HTML file per direction in a `mocks/` folder (ask if another place is preferred), outside the app's source. No framework, no build step, no real data wiring. The first screen and one section below it are enough to judge a direction. If the session has Stitch or a design canvas, those work too.
6. **Use real content.** The actual product name, a real headline, real feature names. Copy changes how a layout reads, and lorem ipsum hides whether a direction works. Where content does not exist yet, write plausible copy and say it is a draft.
7. **Show them side by side** in the browser, at desktop and at 390px, with a screenshot of each when the session can show images.
8. **Name each one in a few words, say which you would pick and why, then ask.**

## What it prints

```
Skills loaded: design-taste-frontend (direction)
A. "Field notes": editorial, one column, large sans type, photography-led
   Draws on: <link>, for the pacing
B. "Instrument panel": dense, dark, data as decoration
   Draws on: <link>, for the grid
My pick: A, because ...
```

## After the pick

- Save the pick: `node <skill-dir>/scripts/state.mjs add picks "Mock: <the direction>"`, and `add turned-down` for the others with the reason given.
- Carry the chosen direction forward exactly. Drifting back to a default while building is the usual failure, so restate the pick as the `Concept:` block when the build starts.
- A mix is a fair answer ("A's layout with B's type"). Make one more mock of the mix before building, because combinations rarely look the way they sound.
- Mocks are not the build. Start the real page in the project's own stack and tokens, and delete the `mocks/` folder unless the user wants to keep it.

## Limits to respect

- No more than three. A fourth direction usually means the brief is not clear yet; ask a question instead.
- Do not polish. If a mock takes longer than about ten minutes, it has become a build.
- Placeholder imagery is fine here and only here. Mark it so it is not mistaken for a decision.
