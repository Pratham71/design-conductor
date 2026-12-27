# Commands

Every command, what it does, and what it takes. Each has a file, `commands/<name>.md`, which is the thing to read and follow. Typed as `/design-conductor <command> <the rest>`, or `/design-conductor:<command>` when the skill is installed as a plugin.

| Command | What it does |
|---|---|
| **Run the flow** | |
| `quick <brief>` | The whole flow in about thirty minutes, every step smaller. The right first run |
| `brief [text]` | Writes down what is being made, without building. Every later command starts from it |
| `concept <brief>` | Two or three candidate ideas for the page, each as the four-line block; the user picks |
| `scout <need>` | Opens the reference sites and relays a shortlist to pick from. Builds nothing |
| `mocks <brief>` | Two or three distinct directions as cheap static mocks, before real code |
| `palette <brief>` | Two or three anchored colour options shown on real UI. Writes tokens only after the pick |
| **Build one part** | |
| `fit <component>` | Makes one borrowed component belong: the project's tokens, sizes and motion, and a check on what it drags in |
| `showpiece <idea>` | Plans and builds the one memorable effect, fallback first, measured on the phone profile |
| `assets <need>` | Images, illustrations, 3D and sound from sources that may be used, prepared and recorded |
| `copy [target]` | Writes or reviews the words from real product facts, before layout is fixed around them |
| `states [screen]` | Loading, empty, error, slow, undo and overflow states for product UI |
| **Check and improve** | |
| `audit <target>` | Checks an existing page and reports findings by severity. Fixes only what the user picks |
| `refine [target]` | Compares the build with its mock or references and closes the largest gaps, up to three rounds |
| `responsive <target>` | Six widths plus zoom, landscape, long text and large text |
| `findability <target>` | Whether search engines and AI answer engines can read and quote the page |
| `compare <a> <b>` | Two pages, two runs, or a build against its reference, side by side |
| `score [url]` | Records Lighthouse, weight and failed checks for this run and shows the history |
| **Keep and hand over** | |
| `status` | Where the saved run stands, checked against the project. Read-only |
| `resume` | Picks a run back up in a new session without re-asking |
| `record` | Writes `DESIGN.md` and the list of deliberate choices that audits should not flag |
| `profile [learn, tidy, forget]` | The user's taste profile: what they pick and turn down across projects |
| `handoff` | The document someone else needs to pick the work up |
| `credits [write]` | Whose skills, components and media are in the project, with licences |
| `deploy` | A preview link on the user's own host account. Asks before anything is published |
| **Look after the skill** | |
| `setup` | First-run setup: doctor, core skills, browser check, sign-in sites, preferences file |
| `doctor` | Which routed skills and tools are on this machine, and how to get the rest. Changes nothing |
| `trends [topic]` | What is rising, settled and overused, read from live sites today |
| `refresh [site]` | Re-reads reference sites and updates the catalog |
| `add-site <url>` | Adds a new reference site to the skill's notes |

## How a command behaves

- A first word only counts as a command when the rest reads as its argument. `doctor`, `setup`, `status`, `resume`, `record`, `handoff` and `deploy` take no brief, so `/design-conductor doctor's office booking page` is a brief, not the doctor. When it could be either, ask.
- A command does its own part of the flow and stops. It reads what is saved first (`scripts/state.mjs start`), keeps the rules in `SKILL.md`, prints the checkpoint lines that apply to its part, saves what it decided to the run, and ends by naming the step or command that would come next.
- The step files in `flow/` remain the source for how each part is done. A command file says what changes when that part runs alone.
