# trends

Reports what is current in web design right now, from live sources, with dates. The trends list in `references/techniques.md` is a dated note; this command checks it against what is on the sites today.

```
/design-conductor trends
/design-conductor trends for SaaS landing pages
/design-conductor trends in motion
```

## Steps

1. Read "Current trends" in `references/techniques.md` and note its date.
2. **Open the live sources** in the browser, in this session: recent winners and nominees on awwwards, the latest Codrops roundups and demos, new entries on the component libraries in `references/sites.md`, and Mobbin for product UI when the user is signed in. Eight to twelve pages is enough.
3. **Sort what you see into three groups**, each item with one or two links opened today:
   - **Rising**: showing up on several recent, well-regarded sites.
   - **Settled**: everywhere, no longer notable, safe to use.
   - **Overused**: common enough that it now reads as a template or as generated.
4. **Say what each one costs**: performance, accessibility, build effort, and how fast it will date.
5. **Compare with the note in `techniques.md`.** Say what moved between groups. Offer to update the section with today's date; do it only on a yes.

## What it prints

```
Trends, read from the live sites on 2026-12-23 (11 pages opened)

Rising
- Scroll-driven type that resizes with the viewport: <link>, <link>. Cheap, CSS only.
Settled
- ...
Overused
- ...
Changed since the note of 2026-12-11: ...
```

## How to use the result

A trend is context, not an instruction. Use one when it serves the brief and the user's stated feel. When the user asks for something in the Overused group, build it well and say once that it is common, so the choice is informed.

Do not report a trend from memory as current. If the browser is not available, say the list could not be checked and show the dated note instead.
