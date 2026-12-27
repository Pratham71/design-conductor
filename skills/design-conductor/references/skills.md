# Skill inventory

Every skill this one routes to, by group, with when to load it. The quick map in `SKILL.md` covers the common jobs; read a group here when the job is not on it. One group at a time:

```
node <skill-dir>/scripts/ref.mjs skills                 the groups
node <skill-dir>/scripts/ref.mjs skills "Motion"        one group
node <skill-dir>/scripts/ref.mjs skills --find gsap     where a skill is mentioned
```

`flow/skills.md` has the rules for loading. `/design-conductor doctor` says which of these are on this machine.

### Skill inventory

#### Direction and taste

Pick one per task: they contradict each other on purpose.

| Skill | Members | Load when |
|---|---|---|
| `frontend-design*` | `frontend-design`, `frontend-design:frontend-design` | General aesthetic direction for any UI |
| `design-taste-frontend*` | `design-taste-frontend`, `design-taste-frontend-v1` | Landing pages, portfolios, marketing sites |
| `gpt-taste` | | Editorial pages built around heavy GSAP scroll work |
| `high-end-visual-design` | | The page should feel like expensive agency work |
| `minimalist-ui` | | Clean editorial look: warm monochrome, type contrast, no gradients |
| `redesign-existing-projects` | | Upgrading a site or app that already exists |
| `image-to-code*` | `image-to-code`, `imagegen-frontend-web`, `imagegen-frontend-mobile` | Designing image-first, or building from a picture or screenshot |

#### UX intelligence

| Skill | Members | Load when |
|---|---|---|
| `ui-ux-pro-max*` | `ui-ux-pro-max`, `ui-ux-pro-max:ui-ux-pro-max` | Product UI, dashboards, app screens; looking up styles, palettes, font pairings, UX guidelines |

#### Audit, critique and polish

Pull the whole family.

| Skill | Members | Load when |
|---|---|---|
| `impeccable*` | Evaluate: `critique`, `audit`. Refine: `polish`, `bolder`, `quieter`, `distill`, `harden`, `onboard`. Enhance: `animate`, `colorize`, `typeset`, `layout`, `delight`, `overdrive`. Fix: `clarify`, `adapt`, `optimize`. Build: `shape`, `init`, `document`, `extract`. Iterate: `live` | Any review or improvement pass. For a full audit run `critique` and `audit`, then the fixes they point to |
| `design:*` | `design:design-critique`, `design:accessibility-review` | A second, structured critique alongside `impeccable`, and the WCAG review. The whole plugin is in its own table below |
| `transitions-*` | `transitions-dev`, `transitions-polish` | Auditing and tuning motion that already exists (`transitions review`, `transitions polish`) |
| 21st `check` | the `check` tool of `21st:21st` | Reviewing UI code just written against 21st's design rules |
| `references/findability.md` | bundled with this skill | SEO / GEO / AEO audit of public pages |

#### The Design plugin

(`design:*`, by Anthropic) - seven skills that cover the parts of design work around the build

Each takes a URL, a screenshot, a Figma link or a plain description. Without a Figma connector they work from the page in the browser or a screenshot, which is how this skill uses them.

| Skill | Members | Load when |
|---|---|---|
| `design:user-research` | | Before intake can be answered: nobody is sure who the users are or what they need. Plans interviews, surveys and usability tests |
| `design:research-synthesis` | | The user brings raw research (interview notes, survey results, support tickets) and needs themes and priorities out of it before the brief is written |
| `design:design-critique` | | Feedback on a mock, a screenshot or a built page: usability, hierarchy, consistency. Use it on mocks in step 6 and again in step 10 |
| `design:ux-copy` | | Writing or reviewing interface text during the build: button labels, error messages, empty states, confirmations, onboarding |
| `design:design-system` | | The project has a design system to audit, document or extend, or a new component has to fit an existing one |
| `design:accessibility-review` | | A WCAG 2.1 AA audit of any public page or screen: contrast, keyboard use, touch targets, screen-reader behaviour. Part of step 10 |
| `design:design-handoff` | | The work passes to another developer or team: a spec of layout, tokens, component props, states, breakpoints and motion |

#### Components and implementation

| Skill | Members | Load when |
|---|---|---|
| `21st:*` | `21st:21st` (find, show), `21st:21st-ai` (generate), `21st:21st-design-sync` (match the project), `21st:21st-registry` (publish), `21st:21st-video` | Finding or generating components, themes, templates |
| `shadcn-ui` | | Installing and composing shadcn/ui components, forms, theming |
| `ui-styling` | | Tailwind and shadcn styling, dark mode, responsive layout |
| `stitch-*` | `stitch-design`, `stitch-loop`, `design-md`, `react-components` | Generating screens with Stitch, then turning them into React |

#### Design system and brand

| Skill | Members | Load when |
|---|---|---|
| `design*` | `design`, `design-system` | Tokens, component specs, logos, icons, corporate identity |
| `brand*` | `brand`, `brandkit` | Brand voice, identity boards, brand guidelines |
| `banner-design` | | Banners, social images, ad creatives |
| `slides` | | HTML presentations |

#### Motion

| Skill | Members | Load when |
|---|---|---|
| `motion-design` | | Animation principles, choreography, easing, timing |
| `gsap-*` | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-frameworks`, `gsap-performance`, `gsap-utils` | Writing GSAP code. Official GSAP skills; load the members the task touches. They recommend GSAP by default, so choose the tool from `techniques.md` first |
| `animate-ui` | | Animating shadcn, Radix, Base UI or React Aria components, or a custom component in the same motion language; reviewing existing motion |
| `transitions-*` | `transitions-dev`, `transitions-polish` | Implementing specific transitions (modals, tabs, toasts, loaders), then tuning them |
| `references/techniques.md` | bundled with this skill | Choosing between CSS, Motion, GSAP and WebGL; parallax, scroll-driven animation, glass, 3D |

#### Video

| Skill | Members | Load when |
|---|---|---|
| `hyperframes*` | `hyperframes` (start here), `hyperframes-core`, `hyperframes-animation`, `hyperframes-keyframes`, `hyperframes-creative`, `hyperframes-media`, `hyperframes-audio`, `hyperframes-registry`, `hyperframes-studio`, `hyperframes-cli`, `media-use`, `figma`, `remotion-to-hyperframes` | Any video made as HTML compositions |
| Video workflows | `website-to-video`, `product-launch-video`, `pr-to-video`, `music-to-video`, `motion-graphics`, `general-video`, `faceless-explainer`, `embedded-captions`, `talking-head-recut`, `slideshow` | A video of the site, a launch film, a changelog clip, an explainer from text, captions or overlay graphics on a talking-head video, a slideshow |

#### Data and diagrams

| Skill | Members | Load when |
|---|---|---|
| `dataviz*` | `dataviz`, `data:data-visualization`, `data:create-viz`, `data:build-dashboard` | Charts, dashboards, stat tiles |
| `diagram-design*` | `diagram-design`, `diagramming-code` | Sitemaps, user flows, architecture diagrams |

#### Process and support

| Skill | Members | Load when |
|---|---|---|
| `brainstorming` | `brainstorming`, `superpowers:brainstorming` | The idea itself is not defined yet |
| `ask-questions-if-underspecified` | | The brief has a serious gap intake did not close |
| `enhance-prompt` | | Turning a rough idea into a prompt for a generator (Stitch, 21st AI) |
| `humanizer` | | A last pass over page copy and UX text, to strip the phrasing that reads as machine-written |
| `verification-before-completion` | also `superpowers:verification-before-completion` | Before saying the build is done: run the checks and report what they showed |
| `systematic-debugging` | also `superpowers:systematic-debugging` | A layout, hydration or animation bug that does not yield to the first fix |
| `find-skills` | | A need nothing above covers |
| `chrome-mcp-troubleshooting` | | The Chrome extension is not connecting during scouting |
| `agent-browser` | | Browser automation in a harness without a built-in browser |

**Credit.** Every skill above is someone else's work. `references/credits.md` names the maker, source and licence of each (GreenSock for the `gsap-*` skills, Paul Bakaus for `impeccable`, Leonxlnx for the taste skills, and so on). When a handoff names the skills that shaped the work, name their makers too.
