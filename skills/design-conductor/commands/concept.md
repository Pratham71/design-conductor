# concept

Settles the one idea a page hangs on, and nothing else. It is step 4's first half, run on its own, for when the user wants to choose the idea before any scouting or building.

```
/design-conductor concept a landing page for a budgeting app for freelancers
```

## Steps

1. Read the brief if there is one. If not, ask the three things a concept cannot be written without: what it is, who it is for, and two or three words for the feel.
2. Load one taste skill and print `Skills loaded:`.
3. **Look first.** Open four to six whole pages on the inspiration sites (awwwards, Codrops, Mobbin, getdesign.md, or sites the user named) in this session. Ideas that come only from memory are the average of everything, which is what the user is trying to avoid.
4. **Write two or three concepts that differ in kind.** For each, the full block:

```
Concept: the idea in one or two sentences
Remembered for: the one thing a visitor will describe to someone else
Draws on: two or three whole pages, with links, and what each one lends
Breaks the pattern: at least two sections that are not "centred heading plus content"
```

5. **Test each one** before showing it:
   - Could this sit on a competitor's site unchanged? Then it is a style, not a concept.
   - Is "Remembered for" something a person would actually say out loud?
   - Does it need anything the project cannot have (a photo shoot, a 3D model, a budget)? Say so.
6. Say which you would pick and why, and name the safe version for comparison. Then ask.
7. Save the chosen block to the Concept section of `.design-conductor/brief.md`, and record it in the run: `node <skill-dir>/scripts/state.mjs set concept="<its first line>"`, with `add turned-down` for the concepts they passed over and the reason they gave.

For product UI, "Breaks the pattern" becomes "Makes the main task faster": two places where this screen beats a default table-and-cards layout.

## Next

`scout` for what the concept needs, `mocks` to see it, or the full flow.
