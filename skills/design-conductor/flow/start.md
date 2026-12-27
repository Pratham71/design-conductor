# Steps 1 and 2: read the room, intake

## 1. Read the room

Before asking anything, look at what is there, because every question the project already answers is a question the user should not have to answer again.

Start with what is saved, in one call:

```
node <skill-dir>/scripts/state.mjs start
```

It prints the user's preferences, the top of their taste profile, and the saved run in this project if there is one. If a run is in progress, this is a continuation: follow `commands/resume.md` instead of starting over. Then look at the project itself:

- Existing code: framework, styling approach, component library, design tokens, a `DESIGN.md` or brand file
- Existing brand: logo, colours, fonts, a design artifact, a previous site
- What the user already said in this conversation
- A design record: `DESIGN.md`, and `.design-conductor/choices.md` for the things the brand does on purpose. Read them when `start` says they exist
- The stack, read from `package.json` and the config files, not assumed. Several libraries in the catalog are React-only and several assume Tailwind; on Vue, Svelte, Astro or plain HTML, scout the ones that fit and take ideas, not code, from the rest

## 2. Intake

Ask in one batch, with concrete options to pick from where the harness supports it (a question dialog is better than a wall of text). Drop anything step 1 already answered. Aim for four or five questions, not a form.

Always cover these two, because they are the choices people most want to make themselves and are least often asked about:

- **Mocks first?** "Do you want UI/UX mocks to choose between before I write real code?" Options: 2-3 distinct directions as quick mocks / one mock to confirm / straight to build.
- **Palette?** "How do you want colours handled?" Options: I have a palette / show me 2-3 options to choose from / derive it from a reference I name.

Cover these when unknown:

- **What and who** - what is being made, for whom, and the one thing it has to achieve
- **Feel** - two or three adjectives, plus any site they love or cannot stand
- **Motion appetite** - still / subtle / expressive / showpiece (3D, shaders, glass, scroll choreography). At expressive or showpiece, also ask whether they want an intro sequence and whether they want sound; both are opt-in
- **Freedom** - follow the references closely / balanced / your call. "Your call" is permission to pick the bolder idea in step 4, not to skip the choices that are theirs (palette, picks)
- **Scouting** - it runs by default (it is one of the four checkpoints in `SKILL.md`), so ask which parts they most want options for, not whether to scout
- **Their own picks** - "Anything you already want in it: a component, a link, a screenshot, a site to look at, a direction?" What the user brings is used first, and scouting fills the gaps around it
- **Findability** - for anything public: "Does this need to be found in search and AI answers?" (decides whether step 9 runs, and shapes how the page is rendered)
- **Constraints** - stack, deadline, content readiness, anything fixed

If the idea itself is still fuzzy (they do not yet know what the product or page is), load `brainstorming` first. Otherwise this intake is the interview; do not run two.

Drop a question the preferences or the profile already answer, and say which default was taken from them, so the user can overrule it.

Write the answers to `.design-conductor/brief.md` in the shape `commands/brief.md` gives, keeping the user's own words. Then start the saved run:

```
node <skill-dir>/scripts/state.mjs init "<what is being made, in a few words>"
```

From here on, each thing that happens is written down when it happens (`references/memory.md` has the table). The run can then be picked up after the conversation is compacted or closed without asking the user anything twice.

Next: `flow/skills.md`.
