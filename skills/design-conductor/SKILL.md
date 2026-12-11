---
name: design-conductor
description: Front door for any frontend design or UI build work. Runs a short intake (mocks first? palette options? motion level?), loads only the design skills each step needs (taste, UX, components, motion, video, dataviz, audit), scouts curated reference sites (21st.dev, reactbits.dev, awwwards, getdesign.md, motion.dev and others) in the browser, relays a shortlist to pick from before building, and carries playbooks for advanced techniques (real glassmorphism, parallax, GSAP, WebGL, Blender 3D, optimistic UI, performance, trends) and SEO / GEO / AEO. Use whenever the user wants to design, build, restyle, redesign or audit a website, landing page, dashboard, app screen, section or component; asks for inspiration, components, colour palettes, mockups, animations, transitions, glass, parallax, shaders or 3D; asks about SEO or AI search visibility; says "make it look good", "find me components", "no AI slop"; or starts any UI task without naming design skills. Reach for this first, before any individual design skill.
---

# Design Conductor

The user used to open every frontend session by re-explaining the same briefing: which design skills exist, which sites to look at, and how they like to be consulted. This skill is that briefing, written once.

It is a conductor, not a rulebook. The actual design rules live in the specialist skills. This skill decides what to ask, which skill to load when, where to look for material, and what to put in front of the user before code gets written.

If invoked with arguments (`/design-conductor a pricing page for ...`), treat them as the brief and start from step 1.

## The flow

1. **Read the room** - what already exists
2. **Intake** - ask what is not already known
3. **Load skills** - only the ones the current step needs
4. **Scout** - browse the reference sites for components and inspiration
5. **Relay** - show the user a shortlist and let them pick
6. **Mocks** - if they asked for them
7. **Palette** - real options, chosen by the user
8. **Build** - with the picked pieces, adapted to the project
9. **Findability** - SEO, GEO and AEO, for public pages
10. **Audit and check** - in a real browser

Scale this to the task. A full landing page gets every step. "Add a nicer hover to this card" gets a one-line check on motion appetite, a quick look at the transition sites, and the build. Say which steps are being skipped and why, so the user can pull one back in.

## Bundled references

Read these when the step calls for them, not up front.

| File | Read when |
|---|---|
| `references/sites.md` | Before scouting (step 4). Every reference site, what it is good for, how to get things from it |
| `references/catalog.md` | Before scouting and when picking components. What is on each site by component name, a find-by-need table across all libraries, notes from fitting components into real projects, and which sites ship agent skills or MCP servers |
| `references/credits.md` | Writing a handoff, a README or any summary that names the skills used. Who made each skill this one routes to, its source and its licence |
| `references/techniques.md` | The design calls for real glass, parallax or scroll animation, GSAP, Motion, WebGL or WebGPU, Blender-made 3D models, or optimistic UI; when choosing an animation tool; for the performance budget, modern CSS, good practices and current trends |
| `references/findability.md` | A public page needs to be found in search or AI answers (step 9) |

## 1. Read the room

Before asking anything, look at what is there, because every question the project already answers is a question the user should not have to answer again.

- Existing code: framework, styling approach, component library, design tokens, a `DESIGN.md` or brand file
- Existing brand: logo, colours, fonts, a design artifact, a previous site
- What the user already said in this conversation

If the codebase is large and unfamiliar, load `graphify` to map it before proposing a redesign.

## 2. Intake

Ask in one batch, with concrete options to pick from where the harness supports it (a question dialog is better than a wall of text). Drop anything step 1 already answered. Aim for four or five questions, not a form.

Always cover these two, because the user specifically wants to be asked:

- **Mocks first?** "Do you want UI/UX mocks to choose between before I write real code?" Options: 2-3 distinct directions as quick mocks / one mock to confirm / straight to build.
- **Palette?** "How do you want colours handled?" Options: I have a palette / show me 2-3 options to choose from / derive it from a reference I name.

Cover these when unknown:

- **What and who** - what is being made, for whom, and the one thing it has to achieve
- **Feel** - two or three adjectives, plus any site they love or cannot stand
- **Motion appetite** - still / subtle / expressive / showpiece (3D, shaders, glass, scroll choreography)
- **Scouting** - "Want me to scout the reference sites for components and inspiration? For which parts?"
- **Findability** - for anything public: "Does this need to be found in search and AI answers?" (decides whether step 9 runs, and shapes how the page is rendered)
- **Constraints** - stack, deadline, content readiness, anything fixed

If the idea itself is still fuzzy (they do not yet know what the product or page is), load `brainstorming` first. Otherwise this intake is the interview; do not run two.

## 3. Load skills for the step

There are far more design skills installed than fit usefully in context at once, and several of them disagree with each other. Load a skill at the moment its step begins, say in a few words why, and let it go when the step is done. Loading everything up front buries the task under rules that mostly do not apply.

Load a skill by invoking it by name (the Skill tool in Claude Code, the equivalent in other harnesses).

How to read the inventory below:

- A name ending in `*` is a **family**. Load the whole family for that step: the parent skill plus whichever members or sub-commands the step calls for. For audit and polish work in particular, pull the full family so nothing in the review is missed.
- A name marked `†` exists in the shared skills folder (`~/.agents/skills/<name>/`) but was not linked into Claude Code when this was written. If it cannot be invoked by name, read its `SKILL.md` from that folder directly.

### Skill inventory

**Direction and taste** - pick one per task (see the rule below)

| Skill | Members | Load when |
|---|---|---|
| `frontend-design*` | `frontend-design`, `frontend-design:frontend-design` | General aesthetic direction for any UI |
| `design-taste-frontend*` | `design-taste-frontend`, `design-taste-frontend-v1` | Landing pages, portfolios, marketing sites |
| `gpt-taste` | | Editorial pages built around heavy GSAP scroll work |
| `high-end-visual-design` † | | The page should feel like expensive agency work |
| `minimalist-ui` † | | Clean editorial look: warm monochrome, type contrast, no gradients |
| `redesign-existing-projects` | | Upgrading a site or app that already exists |
| `image-to-code*` | `image-to-code`, `imagegen-frontend-web` †, `imagegen-frontend-mobile` † | Designing image-first, or building from a picture or screenshot |

**UX intelligence**

| Skill | Members | Load when |
|---|---|---|
| `ui-ux-pro-max*` | `ui-ux-pro-max`, `ui-ux-pro-max:ui-ux-pro-max` | Product UI, dashboards, app screens; looking up styles, palettes, font pairings, UX guidelines |

**Audit, critique and polish** - pull the whole family

| Skill | Members | Load when |
|---|---|---|
| `impeccable*` | Evaluate: `critique`, `audit`. Refine: `polish`, `bolder`, `quieter`, `distill`, `harden`, `onboard`. Enhance: `animate`, `colorize`, `typeset`, `layout`, `delight`, `overdrive`. Fix: `clarify`, `adapt`, `optimize`. Build: `shape`, `init`, `document`, `extract`. Iterate: `live` | Any review or improvement pass. For a full audit run `critique` and `audit`, then the fixes they point to |
| `design:*` | `design:design-critique`, `design:accessibility-review`, `design:design-system`, `design:design-handoff`, `design:ux-copy`, `design:user-research`, `design:research-synthesis` | Structured critique, WCAG review, system audit, dev handoff, UX copy |
| `transitions-*` | `transitions-dev`, `transitions-polish` | Auditing and tuning motion that already exists (`transitions review`, `transitions polish`) |
| 21st `check` | the `check` tool of `21st:21st` | Reviewing UI code just written against 21st's design rules |
| `references/findability.md` | bundled with this skill | SEO / GEO / AEO audit of public pages |

**Components and implementation**

| Skill | Members | Load when |
|---|---|---|
| `21st:*` | `21st:21st` (find, show), `21st:21st-ai` (generate), `21st:21st-design-sync` (match the project), `21st:21st-registry` (publish), `21st:21st-video` | Finding or generating components, themes, templates |
| `shadcn-ui` | | Installing and composing shadcn/ui components, forms, theming |
| `ui-styling` | | Tailwind and shadcn styling, dark mode, responsive layout |
| `stitch-*` † | `stitch-design`, `stitch-loop`, `design-md`, `react-components` | Generating screens with Stitch, then turning them into React |

**Design system and brand**

| Skill | Members | Load when |
|---|---|---|
| `design*` | `design`, `design-system` | Tokens, component specs, logos, icons, corporate identity |
| `brand*` † | `brand`, `brandkit` | Brand voice, identity boards, brand guidelines |
| `banner-design` | | Banners, social images, ad creatives |
| `slides` | | HTML presentations |

**Motion**

| Skill | Members | Load when |
|---|---|---|
| `motion-design` | | Animation principles, choreography, easing, timing |
| `gsap-*` | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-frameworks`, `gsap-performance`, `gsap-utils` | Writing GSAP code. Official GSAP skills; load the members the task touches. They recommend GSAP by default, so choose the tool from `techniques.md` first |
| `animate-ui` | | Animating shadcn, Radix, Base UI or React Aria components, or a custom component in the same motion language; reviewing existing motion |
| `transitions-*` | `transitions-dev`, `transitions-polish` | Implementing specific transitions (modals, tabs, toasts, loaders), then tuning them |
| `references/techniques.md` | bundled with this skill | Choosing between CSS, Motion, GSAP and WebGL; parallax, scroll-driven animation, glass, 3D |

**Video**

| Skill | Members | Load when |
|---|---|---|
| `hyperframes*` | `hyperframes` (start here), `hyperframes-core`, `hyperframes-animation`, `hyperframes-keyframes`, `hyperframes-creative`, `hyperframes-media`, `hyperframes-audio`, `hyperframes-registry`, `hyperframes-studio`, `hyperframes-cli`, `media-use`, `figma` †, `remotion-to-hyperframes` † | Any video made as HTML compositions |
| Video workflows | `website-to-video`, `product-launch-video`, `pr-to-video`, `music-to-video`, `motion-graphics` †, `general-video` †, `faceless-explainer` †, `embedded-captions` †, `talking-head-recut` †, `slideshow` † | A video of the site, a launch film, a changelog clip, an explainer from text, captions or overlay graphics on a talking-head video, a slideshow |

**Data and diagrams**

| Skill | Members | Load when |
|---|---|---|
| `dataviz*` | `dataviz`, `data:data-visualization`, `data:create-viz`, `data:build-dashboard` | Charts, dashboards, stat tiles |
| `diagram-design*` | `diagram-design`, `diagramming-code` | Sitemaps, user flows, architecture diagrams |
| `graphify` | | Mapping an unfamiliar codebase before changing it |

**Process and support**

| Skill | Members | Load when |
|---|---|---|
| `brainstorming` | `brainstorming`, `superpowers:brainstorming` | The idea itself is not defined yet |
| `ask-questions-if-underspecified` | | The brief has a serious gap intake did not close |
| `enhance-prompt` | | Turning a rough idea into a prompt for a generator (Stitch, 21st AI) |
| `humanizer` † | | A last pass over page copy and UX text, to strip the phrasing that reads as machine-written |
| `verification-before-completion` | also `superpowers:verification-before-completion` | Before saying the build is done: run the checks and report what they showed |
| `systematic-debugging` † | also `superpowers:systematic-debugging` | A layout, hydration or animation bug that does not yield to the first fix |
| `find-skills` | | A need nothing above covers |
| `chrome-mcp-troubleshooting` | | The Chrome extension is not connecting during scouting |
| `agent-browser` † | | Browser automation in a harness without a built-in browser |

**Credit.** Every skill above is someone else's work. `references/credits.md` names the maker, source and licence of each (GreenSock for the `gsap-*` skills, Paul Bakaus for `impeccable`, Leonxlnx for the taste skills, and so on). When a handoff names the skills that shaped the work, name their makers too.

Two rules of thumb:

- **One taste skill per task.** The taste skills overlap and contradict each other on purpose (different authors, different opinions). Pick the one that matches the job and follow it; mixing two produces mush. If the user names one, use that one. Audit families are the opposite: there, more coverage is the point.
- **Missing skills are not blockers.** Not every harness has every skill. If one is not installed, carry on with the nearest alternative from its table, or use `find-skills` to locate a replacement, and mention it once.

The user's direct instructions and the project's own files outrank any loaded skill.

## 4. Scout

The reference sites are in `references/sites.md`: a table of every site, a pick-by-need table, then an entry per site with install patterns, cost notes and the paths worth going to. Read that file before browsing; it saves wandering around home pages.

**Which browser.** Use the Claude in Chrome extension first: it is the user's standing preference for component hunting and frontend work. Fall back to the built-in browser pane if the extension is not connected. For 21st.dev, use the 21st MCP tools when they are available, since search is faster and thumbnails are free. Plain fetch is fine for docs pages and `llms.txt` files.

**How to scout well.**

- Scout for a specific need ("hero with a 3D object", "pricing table", "page transition"), not "good stuff". Write down the needs first; three to six is typical.
- Start from `references/catalog.md`. Its find-by-need table names the candidates across every library, so the browser is for looking at the two or three that fit, not for discovering what exists. Draw from several libraries, not only the one used last time.
- When a need is not in the catalog, or a slug has moved, browse the site and then add what you found to the catalog.
- Go to the category page for that need on two or three relevant sites. Do not tour every site for every need.
- For each candidate, open its own page and capture: the direct URL, what it looks like and does, the stack it needs, and how to get it (install command, copy, or download). A home-page link is useless to the user.
- Take screenshots of strong candidates when the harness can show them. A picture settles in seconds what a paragraph cannot.
- Keep it bounded: roughly three to five candidates per need, then stop and relay. The user would rather see a short list quickly than wait for an exhaustive one.

**Boundaries.**

- Inspiration sites (awwwards, Codrops, Mobbin and the sites they showcase) are for ideas: layout, rhythm, type, motion. Take the idea and rebuild it; do not lift their code or assets.
- Component libraries are for code. Follow each one's licence, and flag anything that is paid, pro-tier, or licence-unclear instead of quietly using it.
- Never sign in, start a trial, or buy anything on the user's behalf. If something good sits behind a login or paywall, show it to the user and let them decide.
- Some sources meter usage (21st.dev limits free code copies per day). Browse freely, but pull code only for pieces the user picked.
- Several sites offer their own agent kits, skills or MCP servers. The table in `references/catalog.md` lists them and says which are already installed (the GSAP and Animate UI skills are). Mention the others when relevant, read a skill's files before installing it, and ask first unless the user has already said to add it, since it changes their setup.

If a site has changed, moved, or the notes in `references/sites.md` turn out wrong, fix the file. When the user mentions a new site, add it there the same way.

## 5. Relay

Report findings as a shortlist the user can decide from, grouped by need. For each candidate:

```
### Hero
1. **Name** - site - direct link
   What it is: one line on what it looks like and does
   Why it fits: one line tied to this project's feel and constraints
   Get it: `install command` or "copy from Code tab" - stack it needs
   Flags: paid / login / heavy dependency / none
```

Lead each group with the one you would pick and say why. Then ask which they want. Do not start building on unpicked candidates: the point of scouting is that the user chooses.

For pure inspiration (no code to take), relay the idea instead: the link, a screenshot if possible, and the specific thing worth borrowing ("the way the nav collapses into a pill on scroll").

## 6. Mocks

Only when the user asked for them in intake.

- Make the directions genuinely different (layout, type, density, mood), not three tints of one idea. Two or three is enough.
- Keep them cheap: static HTML, a design canvas artifact, or Stitch (`stitch-design`) if the harness has it. Real content, not lorem ipsum, since copy changes how a layout reads.
- Show them side by side, name each direction in a few words, and say what you would pick.
- After the user chooses, carry the choice forward exactly; do not drift back to a default while building.

## 7. Palette

The user wants to choose colours and does not want AI slop. Slop here means the palettes a model produces when it has nothing to anchor on: purple-to-blue gradients, indigo-on-white SaaS, neon accents on near-black, a rainbow of equally loud colours. They look generated because they come from nowhere.

So anchor every palette in something real, and say what:

- the existing brand, logo or product
- a reference the user named, or a site found while scouting
- a design system from getdesign.md that matches the feel
- the subject matter itself (materials, photography, the physical world the product lives in)
- a curated palette from `ui-ux-pro-max`, picked for the product type

Then build it properly:

- One dominant hue family, neutrals tinted slightly toward it, one accent used sparingly. Restraint reads as intent.
- Define roles, not just swatches: background, surface, text, muted text, border, accent, and the state colours.
- Check contrast for body text and interactive elements (WCAG AA) before showing it, in light and dark if both are needed.
- Offer two or three options that differ in character, and show them rendered on a small piece of real UI, because colours cannot be judged from a list of hex codes.
- Name where each came from and which you would choose. Then the user picks.

## 8. Build

- Use the pieces the user picked. Adapt them to the project's own tokens, fonts and spacing; a pasted component that keeps its original styling looks pasted.
- Take structure and behaviour from a source, and keep the project's visual language.
- Follow the one taste skill loaded for this task.
- When the design uses real glass, parallax or scroll-driven animation, GSAP, WebGL, 3D models, or optimistic UI, read the matching section of `references/techniques.md` first. Each of those has a cheap way to do it badly and a specific way to do it well, and the file also carries the performance budget that showpiece work has to stay inside.
- Treat the trends listed there as context, not instructions. Use one when it serves the brief and the user's stated feel, and say so when a trend they asked for is already being called overused.
- Keep a short note of what came from where (component, source link, licence) in the handoff, so the user can trace it later.
- Try a borrowed component in place and look at it before keeping it. Library components carry their own sizes, radii and colours; `references/catalog.md` has fitting notes. When one teaches you something (a prop that matters, a dependency it drags in, a place it does not work), add a line there.

## 9. Findability (SEO, GEO, AEO)

For public pages the user wants found, read `references/findability.md`. Skip it for logged-in product UI and internal tools.

Read it before building, not only after, because the choices that make a page impressive (text drawn in canvas, content that only exists after JavaScript runs, scroll-driven reveals) are the same ones that can hide the page from search engines and AI crawlers. The reference covers the rendering decisions to make up front, the metadata and structured data to add, how to write content that answer engines and generative engines can quote, and the checks to run before shipping.

## 10. Audit and check

- Load the audit families: `impeccable*` (`critique`, then `audit`, then `polish`), `transitions-*` if there is motion, and `design:accessibility-review` for anything public.
- Open the result in a real browser and look at it at desktop and mobile widths. Check hover, focus and reduced-motion states.
- Check performance against the budget in `references/techniques.md`, and for public pages run the pre-ship checks in `references/findability.md`.
- Report what was built, what was borrowed from where, and anything left rough.
