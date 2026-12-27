# Steps 8 and 9: build, findability

## 8. Build

Mark the step (`node <skill-dir>/scripts/state.mjs step 8`) and list the sections to build as `left` lines, so that what is finished and what is not is on disk: `node <skill-dir>/scripts/state.mjs add left "hero" "pricing" "footer"`, then `node <skill-dir>/scripts/state.mjs done "hero"` as each one is finished.

- Use the pieces the user picked. Adapt them to the project's own tokens, fonts and spacing; a pasted component that keeps its original styling looks pasted.
- Take structure and behaviour from a source, and keep the project's visual language.
- Follow the one taste skill loaded for this task.
- Design the unhappy states with the screen, not after it. For product UI that is loading, empty, error, slow, undo and overflow on every list, table, chart and form; `commands/states.md` has the checklist. A marketing page has them too: what a form shows while sending, after it succeeds and when it fails; what stands in while a heavy effect or a video loads, and when it never does; what a link, a button and a field look like on hover, focus, press and when disabled. A page with only its successful state is half built, and the missing half is found by a customer.
- Words before layout. If the copy does not exist yet, write it from real product facts first (`commands/copy.md`); a layout built around placeholder text is rebuilt when the real text arrives.
- Build the concept from step 4, including its two pattern-breaking sections. If a section drifts back to "centred heading plus content" while building, that is the default reasserting itself; go back to the concept.
- When the brief includes an intro sequence, sound or a showpiece effect, read "Intros, sound and showpiece effects" in `references/techniques.md` before writing any of it. All three are easy to add and easy to get wrong in ways the builder never sees: an intro the builder has already dismissed, sound the agent cannot hear, an effect that is fine on a fast laptop and nowhere else.
- When the design uses real glass, parallax or scroll-driven animation, GSAP, WebGL, 3D models, or optimistic UI, read the matching section of `references/techniques.md` first. Each of those has a cheap way to do it badly and a specific way to do it well, and the file also carries the performance budget that showpiece work has to stay inside.
- Treat the trends listed there as context, not instructions. Use one when it serves the brief and the user's stated feel, and say so when a trend they asked for is already being called overused.
- Interface text is part of the build, not filler for later. For button labels, errors, empty states and confirmations, load `design:ux-copy`; run `humanizer` over longer page copy at the end.
- Write down what came from where as each piece goes in: `node <skill-dir>/scripts/state.mjs add borrowed --stdin`, one line each: `<component or media file> - <source link> - <licence>`. The `Borrowed` line of the end summary and the credits are read from there. When the work is going to another developer or team, load `design:design-handoff` and give them a spec instead of a note.
- Media follows the same rule as code. Music, sound, video, photos, textures and 3D models come from the user, from a source whose licence allows this use, or are made for the project. A film score, a chart song, or a character or scene from a film or game is none of those, however well it fits. When the concept leans on one, say so before building and offer the licensed or original route (a royalty-free track in the same mood, an original design that nods to the source without copying it). If the user supplies the file or asks for it anyway, it is their call: use it, mark it "private use only" on the Borrowed line, and say once that it cannot go public as it is.
- Try a borrowed component in place and look at it before keeping it. Library components carry their own sizes, radii and colours; `references/catalog.md` has fitting notes. When one teaches you something (a prop that matters, a dependency it drags in, a place it does not work), keep it: `node <skill-dir>/scripts/state.mjs note --stdin`, with `<component>: <lesson>` as the input.
- When the user corrects the work or states a preference ("no rounded corners", "that gradient looks generated"), fix it and save it in their words: `node <skill-dir>/scripts/state.mjs add learned --stdin`. It holds for the rest of this run, and `profile learn` reads it at the end.
- Keep the conversation light while building. Read the section of a file you are about to change, not the whole project; do not print a file back after writing it; take a screenshot when something needs looking at, not after every edit.

## 9. Findability (SEO, GEO, AEO)

For public pages the user wants found, read `references/findability.md`. Skip it for logged-in product UI and internal tools.

Read it before building, not only after, because the choices that make a page impressive (text drawn in canvas, content that only exists after JavaScript runs, scroll-driven reveals) are the same ones that can hide the page from search engines and AI crawlers. The reference covers the rendering decisions to make up front, the metadata and structured data to add, how to write content that answer engines and generative engines can quote, and the checks to run before shipping.

Next: `flow/finish.md`.
