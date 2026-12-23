# Reference sites

Where to look for inspiration, components, motion and assets. Notes were read from each site's own pages on 2026-12-11, and ten of them again on 2026-12-23 (see `catalog.md`); sites change, so trust the live page over this file and update the entry when they differ.

"User's note" lines are the user's own words about a site. Treat them as preferences.

This file says what each site is and how to get things from it. For what is actually on each site, by component name, and for which sites ship agent skills or MCP servers, read `catalog.md`.

## Contents

- [Site map](#site-map) - every site in one table
- [Pick by need](#pick-by-need)
- [Inspiration and design language](#inspiration-and-design-language)
- [Component libraries](#component-libraries)
- [Motion and graphics engines](#motion-and-graphics-engines)
- [Assets and marketplaces](#assets-and-marketplaces)
- [Not web UI sources](#not-web-ui-sources)
- [Adding a site](#adding-a-site)

## Site map

Every site in this file. "Source" says who put it on the list: **U** is the user's own list, **C** was added by Claude as a well-known complement and can be removed freely.

| Site | URL | Type | Best for | Get things via | Cost | Source |
|---|---|---|---|---|---|---|
| awwwards | awwwards.com | Inspiration gallery | What great looks like; layout, type, motion ideas | Browse only | Free to browse | U |
| Codrops | tympanus.net/codrops | Tutorials, demos, curated gallery | Creative techniques with write-ups; WebGL and scroll demos | Read articles | Free; some courses paid | C |
| Mobbin | mobbin.com | Screens and flows library | Real product UI patterns, onboarding and checkout flows | Browse; MCP on paid plans | Freemium, account needed | C |
| getdesign.md | getdesign.md | DESIGN.md catalog | "Make it feel like X"; anchoring palette and type | `/<brand>/design-md` | Free to browse; paid tiers | U |
| 21st.dev | 21st.dev | Component registry | Sections, blocks, themes, shaders, gradients | 21st MCP, shadcn CLI | Freemium, 2 free copies a day | U |
| React Bits | reactbits.dev | Animated component library | Backgrounds (67), text effects, micro-interactions; 221 free | `npx shadcn@latest add @react-bits/...` | Free; Pro tier | U |
| amicro | amicro.dev | Micro-interaction library | Icon buttons, morphing, about 110 loaders, card spreads, mono charts | `npx shadcn@latest add @amicro/...` | Free, MIT | U |
| Watermelon UI | ui.watermelon.sh | Component platform | Blocks, dashboards, templates, 130+ animated components | Per-component page; MCP; JSON API | Free, MIT | U |
| Vengeance UI | vengenceui.com | Animated component library | Hover effects, tooltips, scroll layouts | `npx shadcn@latest add @vengeanceui/...` | Open source | U |
| Animate UI | animate-ui.com | Animated primitives | Animated shadcn-style tabs, accordion, switch, icons | `npx @animate-ui/cli@latest ...` | Open source | U |
| UI Lora | uilora.com | Animated component library | Web and React Native animated components | `npx uilora@latest add ...` | Freemium, sign-in for code | U |
| shadcn/ui | ui.shadcn.com | Component foundation | The base components, blocks and charts everything else builds on | `shadcn` CLI | Free | C |
| Magic UI | magicui.design | Animated component library | Text animations, special effects, backgrounds, device mocks | `pnpm dlx shadcn@latest add @magicui/...` | Free; paid templates | C |
| Aceternity UI | ui.aceternity.com | Animated components and blocks | Backgrounds, cards, hero sections, interactions | `npx shadcn@latest add @aceternity/...` | Free; Pro one-time | C |
| Motion | motion.dev | Animation library | Layout, gesture, scroll and spring animation in React, Vue, JS | `npm install motion` | Free; Motion+ paid | U |
| Motion AI Kit | motion.dev/ai-kit | Agent kit for Motion | Teaching the coding agent to write good Motion code | `npx motion-ai` | Free core; Motion+ extras | U |
| Anime.js | animejs.com | Animation engine | Timelines, scroll, SVG, text, framework-free | `npm i animejs` | Free | U |
| GSAP | gsap.com | Animation library | Scroll choreography, pinning, SVG, text splitting | `npm install gsap` | Free | C |
| vgpu | vgpu.sh | WebGPU library | Shaders and GPU graphics, built for agents | `pnpm add vgpu` | Open source | U |
| HorizonX | horizonx.so | Premium asset library | UI kits, shaders, textures, 3D models and scenes | Download with membership; MCP | Paid subscription | U |
| Craftwork | craftwork.design | Components, assets and a skills directory | 1,457 components, illustrations, UI kits, templates, icons, fonts, 3D models, shaders | Copy, download or purchase; MCP | Free items and paid packs | U |
| ForgeGUI | forgegui.com | Game UI generator | Game-styled UI art only | Web generator | Freemium, sign-up | U |
| Pixel2Motion | pixel2motion.com | AI motion tool | Logo and chart animation, when it opens | Waitlist | Not stated | U |

## Pick by need

| Need | Go to first | Then |
|---|---|---|
| Overall inspiration, what great looks like | awwwards | Codrops, HorizonX, 21st.dev |
| Real product UI patterns and flows | Mobbin | awwwards |
| A brand's design language as a spec | getdesign.md | |
| Base components (forms, dialogs, tables) | shadcn/ui | 21st.dev |
| Sections and blocks (hero, pricing, testimonials) | 21st.dev | Aceternity, Watermelon, Vengeance, UI Lora |
| Animated backgrounds, text effects | React Bits | Magic UI, Aceternity, UI Lora, Vengeance |
| Animated versions of standard UI (tabs, accordion, switch) | Animate UI | amicro |
| Transitions and micro-interactions | amicro | React Bits (Micro Interactions), Animate UI, Motion |
| Layout, gesture and spring animation in React | Motion | Motion AI Kit for the agent side |
| Scroll choreography, pinning, parallax | GSAP | Motion, Anime.js; technique notes in `techniques.md` |
| Custom animation code (timelines, SVG, text) | Anime.js | GSAP |
| Glass effects | React Bits, 21st.dev | technique notes in `techniques.md` |
| Shaders, gradients | 21st.dev, HorizonX | vgpu |
| 3D shapes, scenes, WebGPU | HorizonX | vgpu; Blender pipeline in `techniques.md` |
| Themes and colour | 21st.dev (themes) | getdesign.md |
| Dashboards and templates | Watermelon | shadcn/ui blocks, 21st.dev, Craftwork |
| Illustrations, icons, fonts, UI kits | Craftwork | HorizonX |
| Technique tutorials with code | Codrops | |

## Inspiration and design language

### awwwards - https://www.awwwards.com/
- **What:** award gallery of the best website design (Sites of the Day/Month/Year, nominees), with collections and a template market.
- **Use for:** inspiration only. Layout, type, rhythm, motion ideas. Open the winning site itself and study it.
- **Go to:** `/websites/` (winners), `/websites/sites_of_the_day/`, `/websites/animation/`, `/websites/webgl/`, `/websites/gsap-animation/`, `/websites/react/`, `/collections/`, `/elements/`. Filter by category or technology.
- **Cost:** browsing is open. Pro accounts and the Market (templates, priced per item) are paid.
- **Take:** ideas, not code. These are other people's shipped sites.
- **User's note:** inspo.

### Codrops - https://tympanus.net/codrops/
- **What:** web-creativity publication: tutorials, case studies, demos, and a "Discover" gallery of about 2,000 handpicked sites and tools.
- **Use for:** learning how a specific effect is built (WebGL, scroll, type), and finding tools by category.
- **Go to:** `/codrops/category/tutorials/`, `/codrops/tag/case-study/`, `/codrops/discover/`, `/codrops/hub/`.
- **Cost:** articles are free to read; some courses are paid.
- **Take:** the technique. Check each demo's own licence before reusing code.
- **Source:** added by Claude.

### Mobbin - https://mobbin.com/
- **What:** searchable library of real mobile app, web app and website screens, flows and UI patterns.
- **Use for:** product UI: how shipped apps handle onboarding, checkout, paywalls, empty states, navigation, pricing sections.
- **Go to:** `/explore`. Agent docs at `/llms.txt`.
- **Cost:** freemium and an account is required; the free account has limited access. MCP and API are on paid plans.
- **Take:** patterns, not pixels. The sign-in is the user's to do.
- **Source:** added by Claude.

### getdesign.md - https://getdesign.md/
- **What:** a catalog of `DESIGN.md` files, each an independent analysis of a well-known site's design system (Stripe, Linear, Vercel, Apple, Notion and 500+ more), written for coding agents.
- **Use for:** when the user says "make it feel like X", or to anchor a palette and type system in a real design language.
- **Go to:** `/design-md` (catalog), `/<brand>/design-md` for one brand (for example `/stripe/design-md`, `/linear.app/design-md`). Search endpoint: `/.well-known/search?q={query}`.
- **Cost:** browsing is free. Private requests, Catalog Pass and Pro are paid. Licence of the free files is not stated.
- **Take:** the system (tokens, scale, principles) as a reference. Adapt it; do not clone a brand.

## Component libraries

### 21st.dev - https://21st.dev/
- **What:** community registry of React components, templates, shadcn themes, shaders and gradients by design engineers.
- **Stack:** React + TypeScript + Tailwind, shadcn/ui registry format. Works with Next.js, Vite, Remix, Astro.
- **Go to:** `/community/components`, `/community/templates`, `/community/themes`, `/community/libraries`. Agent docs at `/llms.txt`, `/ai.md`, `/mcp.md`.
- **Get it:** the 21st MCP tools when connected (search and thumbnails are free; fetching a component's code uses the plan's allowance), or the shadcn CLI / "Copy prompt" on the component page. MCP setup: `npx @21st-dev/cli@latest init --client <cursor|claude|codex|vscode|devin>`.
- **Cost:** freemium. Browsing is free; the free plan allows 2 component copies a day. Membership unlocks unlimited copies and premium templates. So pull code only for picked items.
- **User's note:** inspo, components, colours, shaders, etc.

### React Bits - https://reactbits.dev/
- **What:** free, open-source library of animated React components, installed as source you own. Repo: `github.com/DavidHDev/react-bits`.
- **On it:** Text Animations, Animations, Components, Backgrounds, Micro Interactions.
- **Stack:** React, in four variants: JavaScript or TypeScript, plain CSS or Tailwind.
- **Go to:** `/get-started/index` (browse all), `/c/text-animations`, `/c/animations`, `/c/components`, `/c/backgrounds`, `/c/micro`, `/get-started/installation`.
- **Get it:** `npx shadcn@latest add @react-bits/SplitText-TS-TW` (component name, then `JS`/`TS`, then `CSS`/`TW`), or copy from the component's Code tab.
- **Cost:** free. A separate Pro tier lives at `/pro` (blocks, app UI, templates and a paid Agent Kit).
- **Licence:** MIT with a Commons Clause: fine inside a site or product, not for reselling the components themselves.
- **Mind:** components carry their own look (fixed sizes, radii, gradients). See "Fitting notes" in `catalog.md` before dropping one into a branded page.
- **User's note:** everything, goated. Check here early for anything animated.

### amicro - https://amicro.dev/
- **What:** 170+ free copy-paste React components for micro-interactions, transitions and motion ("Small motion. Big difference."). Open source, backed by the Vercel OSS program.
- **On it:** Buttons, Morphing, Card Spreads, 3D Carousels, Loaders, Mono Charts, Animations, 3D, Text Animations.
- **Stack:** React, Motion, Tailwind.
- **Go to:** one page per category: `/buttons`, `/morphing`, `/cards`, `/carousels`, `/loaders`, `/mono-charts`, `/animations`, `/3d`, `/text-animations`; `/cli`, `/skills`. Plain fetches get rate-limited (HTTP 429), so open it in the browser.
- **Get it:** `npx shadcn@latest add @amicro/download-button` after adding the registry to `components.json` (`"@amicro": "https://amicro.vercel.app/r/{name}.json"`), or `npx shadcn@latest add https://amicro.vercel.app/r/download-button.json`. Copy-paste also works.
- **Skills:** `npx skills add Subhan-code/Amicro--Micro-transitions-`. Its design-system add-on is written for work inside the amicro repository and carries amicro's own palette, so it is not installed here.
- **Cost:** free, MIT.
- **User's note:** components, transitions.

### Watermelon UI - https://ui.watermelon.sh/
- **What:** open-source React UI platform: animated components, copy-paste blocks, dashboards and templates. Repo: `github.com/WatermelonCorp/watermelon-platform`.
- **Go to:** `/animated-components`, `/blocks`, `/dashboards`, `/templates`, `/developers`, `/llms.txt`.
- **Get it:** install command is on each component's page (not shown on the home page). MCP: `claude mcp add --transport http watermelon https://mcp.watermelon.sh/mcp`, no key needed (ask before adding it). Read-only JSON catalog at `/api/catalog/entries?kind=blocks`.
- **Cost:** free, MIT, no sign-up. Its `llms.txt` says 800+ source-backed examples.

### Vengeance UI - https://www.vengenceui.com/
- **What:** animated React component library focused on hover effects, animated tooltips and scroll-driven layouts for marketing sites. 81 components in 9 families when last read, plus blocks.
- **Stack:** React and Next.js, shadcn registry.
- **Go to:** `/components`, `/blocks`, `/showcase`, `/docs`, `/docs/cli`, `/docs/install-nextjs`.
- **Get it:** `npx shadcn@latest add @vengeanceui/[component]`. Note the spelling: the domain is `vengenceui`, the registry is `@vengeanceui`.
- **Cost:** described as open source; licence name not stated.
- **User's note:** new, not tested yet, looks good. Try a component in isolation before building on it.

### Animate UI - https://animate-ui.com/
- **What:** animated primitives for React: drop-in animated versions of shadcn/ui components, built on Radix UI, Base UI and React Aria. A Vue version is at `/vue`.
- **On it:** primitives (Switch, Tabs, Accordion, Checkbox, Radio Group, Toast, Progress, Sliding Number and more), animated icons.
- **Go to:** `/docs`, `/docs/primitives`, `/docs/icons`, `/docs/cli`, `/docs/skills`.
- **Get it:** `npx @animate-ui/cli@latest animate all`. Its agent skill (`npx skills add imskyleen/animate-ui`) is installed as `animate-ui`: load it when animating shadcn, Radix or Base UI components, since it knows when to run the CLI and when to swap an import.
- **Cost:** source is on GitHub; licence name not stated.
- **User's note:** new, not tested yet, looks good.

### UI Lora - https://www.uilora.com/
- **What:** copy-paste animated component library for Next.js (web) and React Native with Expo (mobile).
- **Stack:** React, TypeScript, Tailwind, Framer Motion on web; React Native, Expo, Reanimated on mobile.
- **Go to:** `/get-started/web/components`, `/get-started/web/getting-started`, `/get-started/mobile/components`, `/showcase`.
- **Get it:** `npx uilora@latest add <component>` (for example `interstellar-fluid-hero`). The MCP page at `/get-started/web/mcp` now sits behind the sign-in. The site says 550+ components.
- **Cost:** freemium. A large free set, usable commercially; full code needs a free sign-in. Backgrounds and Visuals are Pro (one-time purchase). The sign-in is the user's to do.

### shadcn/ui - https://ui.shadcn.com/
- **What:** the foundation most libraries here build on: composable, accessible components you copy into the project and own.
- **On it:** Components (66), AI Elements (21 chat and agent UI parts), Blocks, Charts, a Directory of third-party registries, and Create (a visual preset builder).
- **Stack:** React with Next.js, Vite, TanStack Start, React Router, Astro, Laravel.
- **Go to:** `/docs/components`, `/blocks`, `/charts/area`, `/docs/directory`, `/docs/cli`, `/create`, `/llms.txt`.
- **Get it:** `pnpm dlx shadcn@latest init -t [framework]` for a new project; the `shadcn` CLI adds components after that (see `/docs/cli`). Load the `shadcn-ui` skill for the details.
- **Cost:** free.
- **Source:** added by Claude.

### Magic UI - https://magicui.design/
- **What:** animated component library for React and Tailwind, built as a companion to shadcn/ui. 150+ free components.
- **On it:** Text Animations, Special Effects, Backgrounds, Buttons, Device Mocks.
- **Stack:** React, TypeScript, Tailwind, Motion.
- **Go to:** `/components`, `/docs/components/<name>` (for example `/docs/components/animated-beam`), `/docs/installation`, `/docs/mcp`.
- **Get it:** `pnpm dlx shadcn@latest add @magicui/<name>` (for example `@magicui/marquee`). MCP: `pnpm dlx @magicuidesign/cli@latest install <client>` (ask first).
- **Cost:** components are free and open source. Templates at `pro.magicui.design` are paid.
- **Source:** added by Claude.

### Aceternity UI - https://ui.aceternity.com/
- **What:** components, blocks, pages and templates for React, Next.js and Tailwind, built on Motion. Strong on backgrounds, cards, text effects and hero sections.
- **Stack:** React 19, Next.js, Tailwind v4, Motion, shadcn CLI.
- **Go to:** `/components`, `/components/<name>` (for example `/components/3d-card-effect`), `/blocks/hero-sections`, `/interactions`, `/installation`, `/docs/cli`.
- **Get it:** `npx shadcn@latest add @aceternity/bento-grid`. Search from the terminal: `npx shadcn@latest search @aceternity -q "card"`.
- **Cost:** free components need no login. Pro blocks and templates are a one-time purchase and need a token; flag those to the user.
- **Source:** added by Claude.

## Motion and graphics engines

### Motion - https://motion.dev/
- **What:** animation library for React, JavaScript and Vue (formerly Framer Motion).
- **Use for:** layout animation, gestures, scroll-linked animation, springs, shared-element transitions. The default choice for animation inside a React app.
- **Go to:** `/docs/quick-start`, `/docs/react-layout-animations`, `/docs/react-gestures`, `/docs/react-scroll-animations`, `/docs/react-use-spring`, `/examples?platform=react`, `/examples?platform=js`.
- **Get it:** `npm install motion`. React imports come from `motion/react`; vanilla from `motion` (`import { animate, scroll } from "motion"`).
- **Cost:** the library is free and open source. Motion+ is a paid tier with extra components, examples and tools.
- **User's note:** on the user's list.

### Motion AI Kit - https://motion.dev/ai-kit
- **What:** Motion's kit for AI coding agents: a `/motion` skill with the Motion team's own animation rules, plus an MCP server carrying the current Motion docs with search. Source: `github.com/motiondivision/ai-kit`.
- **Get it:** `npx motion-ai`. The installer sets up Claude Code, Cursor, Amp, OpenCode, Gemini CLI and Copilot. Installing it changes the user's agent setup, so ask first.
- **Cost:** the installer, the skill (MIT), best practices and docs search are free. Examples search, the performance checker, CSS spring generation and the transition editor need Motion+ (`npx motion-ai --plus` and a sign-in, which is the user's to do).
- **Go to:** `/docs/ai-kit`, `/docs/ai-kit-install`. More in the Motion section of `techniques.md`.
- **User's note:** on the user's list.

### Anime.js - https://animejs.com/
- **What:** JavaScript animation engine, framework-agnostic.
- **Use for:** custom animation that no ready-made component covers: timelines, scroll-linked animation, SVG drawing and morphing, text splitting, stagger, draggable, layout animation. Has a Three.js adapter.
- **Go to:** `/documentation`, `/documentation/timeline`, `/documentation/events/onscroll`, `/documentation/text/splittext`, `/documentation/svg/morphto`, `/documentation/adapters/threejs-adapter`, `/easing-editor`.
- **Get it:** `npm i animejs`.
- **Cost:** the engine is free. The Editor and Animator Kit have separate access.

### GSAP - https://gsap.com/
- **What:** JavaScript animation library with plugins for scroll, SVG, UI interactions and text. Framework-agnostic; React via `useGSAP()`.
- **Use for:** scroll choreography (pinning, scrubbing, stacking), complex sequenced timelines, text splitting, Flip layout transitions.
- **Skills:** the official `gsap-*` skills (core, timeline, scrolltrigger, plugins, react, frameworks, performance, utils) are installed. Load the ones the task needs before writing GSAP code.
- **Go to:** `/docs/v3/Installation`, `/docs/v3/Plugins/ScrollTrigger`, `/docs/v3/Plugins/SplitText`, `/docs/v3/Plugins/Flip`, `/resources/React`, `/cheatsheet`, `/showcase/`.
- **Get it:** `npm install gsap`; register plugins with `gsap.registerPlugin(...)`.
- **Cost:** free for everyone, including the plugins (the site credits Webflow's support).
- **Source:** added by Claude.

### vgpu - https://vgpu.sh/
- **What:** a WebGPU library designed for agents, with one API across browser canvases, headless Node.js and serverless. Repo: `github.com/vercel-labs/vgpu`.
- **Use for:** shader and GPU graphics work: backgrounds, generative visuals, effects that need real GPU rendering.
- **Go to:** `/docs`, `/docs/get-started`, `/docs/cli`, `/examples`, `/llms.txt`, `/llms-full.txt`.
- **Get it:** `pnpm add vgpu`; `npx vgpu examples` to discover and copy examples (65 on the site on 2026-12-23). MCP for agents: `npx vgpu mcp --project-from-cwd` (ask first).
- **Cost:** open source; licence name not stated.
- **Mind:** WebGPU support varies by browser. Plan a fallback for anything user-facing.

## Assets and marketplaces

### HorizonX - https://horizonx.so/
- **What:** premium subscription library of UI kits, components, templates, textures, shaders, mockups, cursors, 3D models and real-time three.js environments, plus in-browser tools that export code.
- **Go to:** `/explore` (library), `/tools`, `/textures`, `/shaders`, `/mockups`, `/3d-environments`, `/pricing`.
- **Get it:** downloads are `.fig` or `.zip` and need a membership. Also offers an MCP server (`/mcp`) and a Figma plugin.
- **Cost:** paid subscription, commercial licence included. Login required to download. Prices and discounts change; read `/pricing` on the day instead of quoting one.
- **Take:** browse freely for inspiration and to find candidates. Anything that needs the membership gets shown to the user, who decides.
- **User's note:** inspo, components, 3D shapes, etc.

### Craftwork - https://craftwork.design/
- **What:** began as a design asset marketplace by independent designers (illustrations, UI/UX kits, Figma, Framer and Webflow templates, coded templates, mockups, fonts, icons). As read on 2026-12-23 it also has a directory of 1,457 React and HTML components, 3D models, shaders, a directory of 114 design agent skills, and its own MCP server.
- **Go to:** `/components`, `/skills`, `/3d-models`, `/shaders`, `/inspiration`, `/catalog`, `/catalog/coded-templates`, `/catalog/figma`, `/catalog/framer`, `/catalog/webflow`, `/catalog/icons`, `/catalog/illustrations`, `/catalog/fonts`, `/catalog/mockups`.
- **Cost:** a mix of free and paid. Free catalog items: `/catalog?filterByPrice=free`. Full access is a plan at `/pricing`; terms at `/license`.
- **Take:** start with the free filter and the component directory. The components come from several libraries, so check each one's own licence. Flag paid packs to the user. The MCP server (`npx -y @craftwork-design/wizard@latest`) is not installed; ask before running it.
- **User's note:** for skills, components, etc. Not tested yet.

## Not web UI sources

Listed by the user, but as read on 2026-12-11 they are not places to find web components. Kept here so nobody rediscovers that the slow way.

### ForgeGUI - https://forgegui.com/
- **What:** an AI generator for game UI and asset art (HUDs, buttons, icons, thumbnails) aimed at Roblox, UEFN, Minecraft, Unity and Unreal. Needs sign-up; free tier has starter credits.
- **Use for:** game-styled UI art, if a project ever wants that look. Not for web components.

### Pixel2Motion - https://www.pixel2motion.com/
- **What:** an AI motion design tool for logo animation and data chart animation. Waitlist only when read; there is no library to browse yet. Repo linked: `github.com/nolangz/pixel2motion`.
- **Use for:** revisit when it opens, for logo intros and animated charts.

## Adding a site

When the user mentions a new site, visit it and add it in three places: its component names in `catalog.md` (with a row in "Find by need" where it earns one), and here in two places: a row in the Site map table, and an entry under the right heading with the same fields as the others (what it is, what is on it, stack, the paths to go to, how to get things with the install command quoted exactly as the site shows it, cost and licence, and the user's own note if they gave one). Add it to "Pick by need" if it earns a place. Write only what the site itself says; mark anything unverified as not read.
