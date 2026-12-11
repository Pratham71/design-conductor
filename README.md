# AI_related-stuff

Skills and related tooling for AI coding agents.

## Skills

| Skill | What it does |
|---|---|
| [`design-conductor`](skills/design-conductor/SKILL.md) | Front door for frontend design work. Runs a short intake, loads only the design skills each step needs, scouts a curated list of reference sites for components and inspiration, relays a shortlist to choose from, and carries playbooks for advanced techniques and for SEO / GEO / AEO. |

### design-conductor layout

```
skills/design-conductor/
├── SKILL.md                    the flow, the intake, the full skill inventory
└── references/
    ├── sites.md                every reference site: what it is for, how to get things from it
    ├── catalog.md              what is on each site by component name, a find-by-need table, fitting notes, site skills and MCP servers
    ├── techniques.md           glass, scroll and parallax, GSAP, WebGL and 3D, optimistic UI, performance, trends
    ├── findability.md          SEO, AEO and GEO for public pages
    └── credits.md              who made each skill this one routes to, with source and licence
```

## Installing a skill

Copy the skill's folder into your agent's skills directory, for example:

- Claude Code: `~/.claude/skills/design-conductor/`
- Shared across agents: `~/.agents/skills/design-conductor/`, linked into each agent's own skills folder

Then call it with `/design-conductor`, or let it trigger on any frontend design request.

Those other skills are the work of their own makers (GreenSock, Paul Bakaus, Leonxlnx, HeyGen and others). [`references/credits.md`](skills/design-conductor/references/credits.md) names each one with its source and licence; none of them is copied into this repo.

`design-conductor` routes to other skills by name (taste, UX, motion, audit and so on). It works with whichever of those are installed and skips the ones that are not.
