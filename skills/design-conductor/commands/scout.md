# scout

Looks, and stops. Opens the reference sites for one or more needs and relays a shortlist to pick from. It builds nothing, and writes nothing to the project except lines in a saved run that already exists.

Use it when the user wants options before committing to a build, wants to see what exists for one piece ("a pricing table", "a page transition"), or wants whole-page inspiration for a direction.

```
/design-conductor scout a hero with a 3D object, dark, for a hardware startup
/design-conductor scout page transitions, only React Bits and amicro
/design-conductor scout inspiration for a calm editorial portfolio
```

## Steps

1. **Read what is there.** The preferences file, and the project's stack and tokens if there is a project. The stack decides which libraries are usable at all (several are React-only).
2. **Settle the needs.** If the request names them, use those. If it is a whole page, print the one-line concept first and derive three to six needs from it, as `flow/scout.md` says. Ask one question only if the request could mean two different things.
3. **Scout.** Follow "Reading the references", "How to scout well" and "Boundaries" in `flow/scout.md`: read the catalog by section with `ref.mjs`, check the saved run's `Turned down` lines so nothing rejected is offered again, open every candidate's own page in this session, draw from at least two libraries per need and three across the relay, and keep to three to five candidates per need.
4. **Relay.** Use the relay format in `flow/scout.md`, leading each group with the one you would pick and why. For "inspiration" requests, relay ideas instead of components: the link, a screenshot where possible, and the specific thing worth borrowing.
5. **Stop and ask which they want.** End with the `Sites opened:` line (how many pages, which libraries) and one question. Do not pull code or install anything for candidates that were not picked. When the project has a saved run, add the pages opened, the picks and what was turned down to it (`node <skill-dir>/scripts/state.mjs add sites|picks|turned-down --stdin`, one line per item); without one, write nothing.

## What it prints

```
Skills loaded: none (scout only)
Concept: one line, for a whole-page request
...the shortlist, grouped by need...
Sites opened: 9 pages across React Bits, Aceternity UI, 21st.dev and awwwards
```

## Limits to respect

- The user can narrow or widen the field ("only X", "nothing from Y", "surprise me"). That holds for the whole command.
- Metered sources: browse freely, copy code only after a pick.
- If no browser tool works, say so and stop. A shortlist written from the catalog or from memory is not a scout.

## Next

When they pick, the natural next step is the build: `/design-conductor <brief>` with the picks named, or `/design-conductor quick` for a time-boxed first version.
