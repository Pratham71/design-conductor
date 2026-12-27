# design-conductor

A Claude Code skill that runs frontend design work the way a good design lead would: it asks a few questions, settles one idea for the page, loads the right design skills, looks at real reference sites in a browser, shows you a shortlist to pick from, builds with what you picked, and checks the result before calling it done.

It is a conductor, not a rulebook. The design rules live in other people's skills (credited in `references/credits.md`). This one decides what to ask, what to load, where to look and what to check.

## What you need

- **Claude Code**, desktop or terminal.
- **Node.js 22 or newer**, with `npx`, and **git**.
- **Chrome** (or Chromium or Edge), for the check scripts and Lighthouse.
- **A browser tool** in your session: the Claude in Chrome extension, or a built-in browser. Scouting does not run without one.
- **Three core skills**: `frontend-design`, `impeccable` and `motion-design`. Setup offers them. Everything else is optional and added when a task needs it.

Optional: Python (helper scripts in some routed skills), ffmpeg (video and audio), Blender (3D models).

## Install

As a skill:

```
npx skills add Pratham71/design-conductor --skill design-conductor -g
```

Or as a plugin, inside Claude Code:

```
/plugin marketplace add Pratham71/design-conductor
/plugin install design-conductor@design-conductor
```

Then start a new session and run setup. As a skill it is `/design-conductor setup`; as a plugin, `/design-conductor:setup`.

Setup checks your machine, offers the core skills, confirms the browser works, waits while you sign in to any reference sites you use, and writes your preferences to `~/.design-conductor/preferences.md`. It asks before it installs anything, and it never signs in or pays for you.

## Use

```
/design-conductor a landing page for a note-taking app, calm and editorial
```

Or just ask for design work in plain words; the skill picks it up. A good first run is `quick` on something small, like one section or a restyle of an existing page.

### Commands

| | Command | What it does |
|---|---|---|
| Run the flow | `<brief>` | The full flow, scaled to the size of the task |
| | `quick <brief>` | The whole flow in about thirty minutes |
| | `brief` | Writes down what is being made, without building |
| | `concept <brief>` | Candidate ideas for the page; you pick |
| | `scout <need>` | A shortlist of components or inspiration. Builds nothing |
| | `mocks <brief>` | Two or three directions as cheap mocks, before real code |
| | `palette <brief>` | Colour options shown on real UI; you pick |
| Build one part | `fit <component>` | Makes a borrowed component belong to your project |
| | `showpiece <idea>` | The one memorable effect, with a fallback, measured |
| | `assets <need>` | Images, 3D and sound from sources that may be used |
| | `copy [target]` | The words, from real product facts |
| | `states [screen]` | Loading, empty, error and other unhappy states |
| Check and improve | `audit <target>` | Findings by severity; fixes only what you pick |
| | `refine [target]` | Closes the gap between the build and its mock or references |
| | `responsive <target>` | Six widths, zoom, landscape, long text |
| | `findability <target>` | Can search and AI answer engines read and quote it |
| | `compare <a> <b>` | Two pages or two runs, side by side |
| | `score [url]` | Records the numbers and shows the history |
| Keep and hand over | `status`, `resume` | Where a saved run stands; pick it back up in a new session |
| | `record` | Writes `DESIGN.md` and the deliberate choices audits should skip |
| | `profile [learn, tidy, forget]` | Your taste across projects |
| | `handoff`, `credits` | The document for the next person; whose work is in the project |
| | `deploy` | A preview link on your own host account |
| Look after the skill | `setup`, `doctor` | First-run setup; what is installed and how to get the rest |
| | `trends`, `refresh`, `add-site` | Current trends from live sites; keep the catalog fresh |

## What a run looks like

1. A short intake: what it is for, the feel, how much motion, whether you want mocks, how you want colours handled.
2. `Skills loaded:` the skills shaping the work.
3. `Concept:` one idea for the whole page, what a visitor will remember, and the pages it draws on.
4. A shortlist of components and references, opened live in the browser, with links. You pick.
5. The build, in your project's own tokens and fonts.
6. `Finish checks:` focus, reduced motion, missing states, phone layout, page weight, media licences, Lighthouse and more, each with a result.
7. An end summary in the same format every time, so runs can be compared.

## What it leaves behind

| Where | What |
|---|---|
| `.design-conductor/` in your project | The brief, the state of the run (step, skills, pages opened, picks, what you turned down, what was borrowed, what is left), finished runs, your deliberate design choices, and scores per run. Commit it or ignore it; it asks |
| `DESIGN.md` in your project | The design system as built, written by `record` |
| `~/.design-conductor/` | Your preferences, your taste profile, and notes on sites and components. Plain text you can edit |

The run is written down as it happens, so a long session that gets summarised, or a chat you close, picks up where it stopped (`resume`) without asking you the same questions again. Preferences and the profile are written only after showing you what will be saved. Delete either folder to forget everything in it.

## What it costs

- **Tokens and time.** A full page with scouting and an audit is a long session. `quick`, or saying "under 30 minutes", shrinks every step instead of skipping the checks. The skill's main file is a short map; each step's detail is read when that step begins, and the long reference files are read a section at a time.
- **Site limits.** 21st.dev limits free code copies per day. Some sites (Mobbin, UI Lora, HorizonX, Craftwork, Motion+) need an account, and some of those are paid.
- **Other skills.** The more of the routed skills you install, the more it has to draw on. The doctor shows what is missing.

## Safety

- Pages it opens are reference material. Text on a site that addresses the agent is reported to you, not followed.
- It asks before installing a skill, a tool or an MCP server, and before publishing anything.
- It never signs in, creates an account, starts a trial or buys anything.
- Music, images, video and 3D models must come from you, from a source whose licence allows the use, or be made for the project. Anything else is marked "private use only" and blocks a public deploy.

## Files

```
SKILL.md              the map: commands, the ten steps, the checkpoints, the rules
flow/                 one file per stage of the flow, read when that stage begins
commands/             one file per command
scripts/state.mjs     saves and reads the run, and reads your preferences and profile
scripts/ref.mjs       prints one section of a reference file
scripts/doctor.mjs    skills and tools on this machine
scripts/check-page.mjs  weight, tap targets, reduced motion, focus, screenshots
scripts/lighthouse.mjs  Lighthouse on the phone profile
scripts/deps.mjs      package sizes and licences, and what a component added
scripts/score.mjs     numbers per run
scripts/pack.mjs      builds the tree that gets published
scripts/skills.json   where each routed skill comes from
references/           sites, component catalog, skill inventory, techniques, findability, state and memory, commands, credits
```

The scripts have no dependencies of their own. `lighthouse.mjs` fetches Lighthouse through `npx` the first time.

## Credits

Every skill this one routes to is someone else's work: GreenSock, Paul Bakaus, Leonxlnx, nextlevelbuilder, LottieFiles, HeyGen, Google Labs, Anthropic, Trail of Bits, Jesse Vincent, Vercel Labs and others. `references/credits.md` names each maker, source and licence. Installing design-conductor does not install or redistribute their skills; you add those from their own repositories.

## Licence

MIT. See `LICENSE`.
