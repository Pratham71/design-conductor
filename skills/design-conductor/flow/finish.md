# Step 10: audit, finish checks, end summary

## 10. Audit and check

Mark the step (`node <skill-dir>/scripts/state.mjs step 10`). If the conversation has been compacted since the build began, run `node <skill-dir>/scripts/state.mjs show` first: the end summary below is filled in from it.

- Load the audit families: `impeccable*` (`critique`, then `audit`, then `polish`), `transitions-*` if there is motion, `design:accessibility-review` for anything public, and `design:design-critique` when a second opinion on usability and hierarchy is worth the time.
- Open the result in a real browser and look at it at desktop and mobile widths. Check hover, focus and reduced-motion states.
- Check performance against the budget in `references/techniques.md`, and for public pages run the pre-ship checks in `references/findability.md`.
- Run `scripts/check-page.mjs` and `scripts/lighthouse.mjs` on the running page and put their results on the line below. They cover focus, reduced motion, phone, weight and Lighthouse; the rest is looked at by hand.

**Finish checks.** The first test build looked finished and still failed four of these, none of which show up by looking at the page. A later build passed all of those and still downloaded 47 MB, had phone buttons too small to tap reliably, and played a film score nobody had licensed, so phone, weight and media joined the line. They are run every time and the result is printed on one line:

```
Finish checks: focus pass | reduced motion fail (no CSS fallback) | states fail (form has no error state) | lazy effects pass | empty space pass | fresh session pass | phone fail (nav buttons 30px tall) | weight 1.8 MB first view, 6.2 MB full pass | media pass | numbers pass | Lighthouse phone 94/100/100 | for you: sound, screen reader, touch
```

- **Focus.** After every submit, dialog close and view change, keyboard focus lands on the result or the next sensible control, not on the page body. Tab through the page once.
- **Reduced motion.** Movement stops in CSS (`@media (prefers-reduced-motion: reduce)`) as well as in script, an intro does not play, and nothing essential waits on an animation finishing.
- **States.** Every form, list, table, chart and async action has the states it can be in, not only the successful one: loading, empty, error and success, plus hover, focus, press and disabled on controls. Trigger each one and look at it. Name the ones that are missing. `commands/states.md` has the full checklist for product UI.
- **Lazy effects.** Canvas, WebGL and other heavy effects load as they approach the viewport, with a still fallback, and are not in the first script the page downloads.
- **Empty space.** At the widest and the narrowest width, no card with a blank middle and no long dead gap between sections.
- **Fresh session.** Anything that plays once (an intro, a tip, a first-run state) is tested by clearing its "seen" flag and reloading, because the builder has always already seen it.
- **Phone.** At 390px wide: every button and link is at least 44px on its shorter side (24px is the WCAG AA floor, and it is too small for a thumb), text laid over an image or a canvas still passes contrast where the picture behind it is brightest, and nothing drifts over the nav or the controls. A desktop layout that merely fits is not a pass.
- **Weight.** Print the transfer size of the first view and of one full pass to the bottom of the page, measured on a fresh load, and name the largest files when either is over the budget in `references/techniques.md`. Lazy loading spreads weight out; it does not remove it, and a visitor on mobile data pays for all of it.
- **Media.** Every file that was not made for this project (music, sound, video, photos, textures, 3D models, fonts, data) has a source and a licence that allows this use, and is on the Borrowed line. Anything without one is reported here as "private use only", not left for the user to find in the credits.
- **Numbers.** A figure shown in more than one place (a counter, a stat row, a closing summary) agrees with itself, on first load and after a reload. Each one is computed from a single value in the code, not typed in twice. Skip this, and say so, when the page shows no figures.
- **Lighthouse, phone profile.** Print performance, accessibility and best-practices scores. The floor is 90 for performance (75 when the whole page is a WebGL or 3D scene) and 95 for the other two. Below the floor is a fail: find what costs the most, usually work on the main thread at load or a heavy first image or script, and fix it, or ask the user whether they accept the score. These floors are this skill's own working numbers, so a number from the user replaces them.
- **For the user.** The agent cannot hear sound, use a screen reader or hold a phone. Name each of these that applies and ask the user to try it once.

A check that fails is fixed, or reported as failed. "Not run" with a reason is an allowed result; leaving a check off the line is not. A failed check stays on this line and does not move to "Left out", which is for scope that was cut. Run the checks after the last change: if anything is edited afterwards, rerun what the edit touches, or mark that result "stale".

Save the line when it is printed: `node <skill-dir>/scripts/state.mjs checks "<the whole line>"`. `status`, `handoff`, `deploy` and the next session read it from there.

**End summary.** Close every run with the same block, so two runs (or two models) can be compared at a glance:

```
Built: what, in one line
Concept: as printed in step 4
Skills loaded: name (role), name (role)
Sites opened: how many, and which libraries the picks came from
Borrowed: component or media file - source link - licence (or "private use only")
Finish checks: the line above
Left out: what was cut or not finished, and why
For you to check: what only a human can test
```

All eight lines, in this order, every time. A line with nothing to report says "none" instead of being dropped, because a dropped line and a skipped step look the same. `Skills loaded` lists every skill loaded during the run, the build set and the audit set together. `Skills loaded`, `Sites opened` and `Borrowed` are the ones that get forgotten on long runs, so they are saved as they happen and read back here with `node <skill-dir>/scripts/state.mjs show`, not reconstructed from memory. When a session goes through several rounds of changes, print the block again at the end of each round; lines that did not change can say "as before".

**After the summary.** Close the run with `node <skill-dir>/scripts/state.mjs step done`, and record its numbers with `scripts/score.mjs` so the next run can be compared with this one. Then offer, in one line, the two things that make the next session better: `record` (writes `DESIGN.md` and the deliberate choices) and `profile learn` (adds what this project taught about the user's taste, starting from the `Learned` and `Turned down` lines of the run). Both ask before writing.
