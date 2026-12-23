# Component catalog

What is actually on each reference site, by name, so a need can be matched to a component without touring the sites first. Everything here was read from the sites' own pages in the browser on 2026-12-11. The entries for GSAP, Motion, Anime.js, vgpu, getdesign.md, awwwards, HorizonX, Craftwork and Codrops were read again on 2026-12-23, and each says so. Names are the URL slugs. Libraries add and rename things often, so treat a slug as a strong lead and confirm on the live page before promising it to the user.

`sites.md` says what each site is, what it costs and how to install from it. This file says what is on it.

## Contents

- [Find by need](#find-by-need) - one need, the named candidates across every library
- [Fitting notes from real use](#fitting-notes-from-real-use) - what happened when components were actually dropped into a project
- [Site skills, MCP servers and CLIs](#site-skills-mcp-servers-and-clis) - which sites ship agent tooling, and what is installed here
- Inventories: [React Bits](#react-bits), [amicro](#amicro), [Magic UI](#magic-ui), [Aceternity UI](#aceternity-ui), [Animate UI](#animate-ui), [Vengeance UI](#vengeance-ui), [UI Lora](#ui-lora), [Watermelon UI](#watermelon-ui), [shadcn/ui](#shadcnui), [21st.dev](#21stdev), [Motion examples](#motion-examples), [GSAP](#gsap), [Anime.js](#animejs), [vgpu](#vgpu), [getdesign.md](#getdesignmd), [awwwards](#awwwards), [HorizonX](#horizonx), [Craftwork](#craftwork), [Codrops](#codrops)

## Find by need

Lead with the first library in each row; the rest are alternatives. Abbreviations: RB React Bits, MU Magic UI, AC Aceternity, AU Animate UI, VG Vengeance, AM amicro, UL UI Lora, 21 21st.dev tag.

| Need | Named candidates |
|---|---|
| Dither, pixel, halftone, ASCII, CRT | RB `dither`, `dither-veil`, `pixel-transition`, `pixel-swap`, `pixel-card`, `pixel-trail`, `pixel-blast`, `pixel-snow`, `halftone-reveal`, `faulty-terminal`, `letter-glitch`, `ascii-text`, `gradient-ascii`, `crt-warp`, `neon-glyphs`. MU `dither`, `pixel-image`, `glyph-matrix`, `retro-grid`. AC `dither-shader`, `pixelated-canvas`, `webcam-pixel-grid`, `ascii-art`, `pixel-prompt-button`, `matrix-trail`. VG `pixelated-image-trail`, `ascii-glitch-ripple`. AM "3D Dither Lab Book". 21 `shader` (Paper Shaders' Dithering set lives here) |
| Text that decodes or scrambles | RB `decrypted-text`, `scrambled-text`, `shuffle`, `glitch-text`, `split-flap-text`. MU `hyper-text`. AC `encrypted-text`, `text-flipping-board`. AM "Scramble Text Decoder". AU `morphing-text`. GSAP `ScrambleTextPlugin`. Anime.js `scrambletext` |
| Text entrances and kinetic type | RB `split-text`, `blur-text`, `text-type`, `rotating-text`, `scroll-float`, `scroll-reveal`, `scroll-velocity`, `variable-proximity`, `text-pressure`, `true-focus`, `curved-loop`, `circular-text`. MU `text-animate`, `typing-animation`, `text-reveal`, `word-rotate`, `morphing-text`, `kinetic-text`, `text-3d-flip`. AC `text-generate-effect`, `typewriter-effect`, `flip-words`, `layout-text-flip`, `hero-highlight`. AU `splitting-text`, `typing-text`, `rolling-text`, `sliding-text`, `swapping-text`, `highlight-text`. VG `flip-text`, `stagger-text`, `gooey-text-reveal`, `liquid-text`. GSAP `SplitText`. Anime.js `splittext` |
| Shiny, gradient and decorated text | RB `shiny-text`, `gradient-text`, `fuzzy-text`, `stroke-text`, `depth-text`, `echo-text`, `warp-text`. MU `aurora-text`, `animated-shiny-text`, `animated-gradient-text`, `sparkles-text`, `line-shadow-text`, `video-text`, `comic-text`. AC `colourful-text`, `squiggly-text`, `text-hover-effect`, `canvas-text`. AU `gradient-text`, `shimmering-text` |
| Animated numbers | RB `count-up`, `counter`. MU `number-ticker`. AU `counting-number`, `sliding-number`, `scrolling-number`. VG `animated-number`, `stats-counter`. AC `speed-counter` |
| Hero and section backgrounds | RB has 67 (see inventory): `aurora`, `silk`, `beams`, `light-rays`, `particles`, `galaxy`, `hyperspeed`, `threads`, `waves`, `grainient`, `liquid-chrome`, `plasma`, `prism`, `dot-grid`, `grid-distortion`. AC `aurora-background`, `background-beams`, `wavy-background`, `vortex`, `background-lines`, `shooting-stars-and-stars-background`, `lamp-effect`, `spotlight`, `cloud-shader`. MU `flickering-grid`, `animated-grid-pattern`, `dot-pattern`, `warp-background`, `light-rays`, `noise-texture`, `floating-3d-particles`. AU `stars`, `gravity-stars`, `topography`, `hexagon`, `bubble`. VG `aurora-hero`, `wave-grid-background`, `fluid-morph-bg`, `perspective-grid`, `liquid-ocean`. 21 `background` (587), `shader` (732), `gradient` |
| Glass | RB `fluid-glass`, `glass-surface`, `glass-icons`. AC `liquid-glass`. VG `glass-dock`, `liquid-metal`. HorizonX `/explore/liquid-glass`. vgpu `typegpu-liquid-glass`, `glass-sculpture`. Technique notes in `techniques.md` |
| Cards with a hover effect | RB `spotlight-card`, `tilted-card`, `pixel-card`, `holo-card`, `reflective-card`, `decay-card`, `border-glow`, `magic-bento`. AC `3d-card-effect`, `card-spotlight`, `glare-card`, `comet-card`, `wobble-card`, `evervault-card`, `focus-cards`, `direction-aware-hover`. MU `magic-card`, `neon-gradient-card`, `border-beam`, `shine-border`. VG `glow-border-card`, `cursor-card`. AU `tilt`, `shine` |
| Card stacks, spreads and swaps | RB `card-swap`, `stack`, `bounce-cards`, `scroll-stack`. AM Card Spreads (9 fans and arcs). AC `card-stack`, `draggable-card`, `apple-cards-carousel`. VG `elastic-stack`, `image-scatter` |
| Bento grids | RB `magic-bento`, `masonry`, `chroma-grid`. MU `bento-grid`. AC `bento-grid`, `layout-grid`, blocks `bento-grids`. VG `agent-bento-grid`, `expandable-bento-grid`, `research-bento-grid`, `why-us-bento`. UL `bento-grids`. 21 `grid`. HorizonX `bento-grid-06/09/10/13` |
| Carousels and galleries | RB `carousel`, `circular-carousel`, `depth-carousel`, `flex-carousel`, `circular-gallery`, `dome-gallery`, `flying-posters`, `infinite-menu`, `accordion-gallery`. AM CoverFlow, Time Machine Stack. AC `carousel`, `images-slider`, `burn-carousel`, `liquid-carousel`, `3d-marquee`. VG `perspective-carousel`, `cylinder-carousel`, `diagonal-carousel`, `circular-gallery`. Motion examples: Gallery (28), Carousel (30) |
| Navigation, docks, menus | RB `dock`, `pill-nav`, `card-nav`, `gooey-nav`, `bubble-menu`, `staggered-menu`, `flowing-menu`, `line-sidebar`. MU `dock`. AC `floating-navbar`, `resizable-navbar`, `floating-dock`, `navbar-menu`, `sidebar`, `notch`. VG `spotlight-navbar`, `notch-navbar`, `mega-menu-navbar`, `awwwards-nav`, `glass-dock`. AU `bottom-navigation`, `sidebar`, `navigation-menu`. 21 `navigation-menu` (621) |
| Buttons with a micro-interaction | AM Buttons (36, mostly icon morphs). RB `specular-button`, `sling-button`, `fuse-button`, `hold-button`, `star-border`, `magnet`. MU `rainbow-button`, `shimmer-button`, `ripple-button`, `pulsating-button`, `interactive-hover-button`. AC `magnetic-button`, `moving-border`, `hover-border-gradient`, `stateful-button`, `tailwindcss-buttons`. AU `liquid-button`, `flip-button`, `ripple-button`, `copy-button`. VG `liquid-button`, `candy-button`, `pop-button`, `corner-button`. 21 `button` (1.8K) |
| Animated versions of standard controls | AU primitives for Base UI and Radix (28: accordion, dialog, dropdown-menu, tabs, toast, tooltip, switch and the rest). RB micro set: `squish-switch`, `jelly-radio`, `spring-check`, `rubber-segment`, `glide-select`, `warm-tooltip`, `swipe-toast`, `peek-rating`. Watermelon categories `toggle`, `tabs`, `tooltip`, `dropdown`, `popover` |
| Loaders and progress | AM Loaders (about 110 in five groups). RB `lattice-loader`. AC `loader`, `multi-step-loader`, `image-generation-loader`. VG `kinetic-text-loader`. MU `animated-circular-progress-bar`. AU `progress`. 21 `spinner` |
| Cursors and pointer trails | RB `glow-cursor`, `swarm-cursor`, `target-cursor`, `ghost-cursor`, `splash-cursor`, `blob-cursor`, `crosshair`, `image-trail`, `pixel-trail`, `click-spark`. MU `pointer`, `smooth-cursor`, `cool-mode`. AC `following-pointer`, `pointer-highlight`, `gravity-trail`. AU `cursor`, `magnetic`. Motion examples: Cursor (25). Custom cursors hurt accessibility; use only on showpiece pages |
| Scroll-driven sections | RB `scroll-stack`, `scroll-expand`, `scroll-float`, `scroll-reveal`. AC `parallax-scroll`, `sticky-scroll-reveal`, `macbook-scroll`, `container-scroll-animation`, `hero-parallax`, `tracing-beam`, `timeline`. MU `scroll-progress`, `scroll-based-velocity`. VG `scroll-dissolve-reveal`. AU `scroll-progress`, `scroll-fade`. GSAP `ScrollTrigger`, `ScrollSmoother`. Motion examples: Scroll (16) |
| Page and view transitions | RB `pixel-transition`, `pixel-swap`, `animated-content`, `fade-content`. AU `page-transition`, `auto-height`. Motion examples: Page transitions (25), Layout animations (12), View (11). GSAP `Flip` |
| Logo walls and marquees | RB `logo-loop`. MU `marquee`. AC `infinite-moving-cards`, blocks `logo-clouds`. VG `logo-slider`, `stacked-logos`, `magnetic-spotlight-marquee`. 21 `clients`, `marquee`. One marquee per page |
| Globes and maps | MU `globe`, `dotted-map`. AC `github-globe`, `3d-globe`, `world-map`, `paper-plane-globe`. 21 `globe`, `map` |
| Device and product mocks | MU `safari`, `iphone`, `android`. AC `macbook-scroll`, `keyboard`, `terminal`. MU `terminal`, `code-comparison`, `file-tree`. VG `interactive-keyboard`. HorizonX `/mockups` |
| 3D objects and model viewers | RB `model-viewer`, `lanyard`, `cubes`, `ballpit`. VG `model-viewer`, `solar-system`. AC `3d-pin`. AM 3D (4). HorizonX `/3d-models`, `/3d-environments`, `/svg-to-3d`. vgpu examples. Motion examples: 3D (22) |
| AI chat and agent UI | shadcn AI Elements (21: `chat`, `prompt-input`, `reasoning`, `tool`, `sources`, `plan`, `task`, `subagent`, `terminal` and more). RB `prompt-bar`, `thought-line`, `voice-pill`. 21 `ai-chat` (528). UL `chat-ui`. MU `terminal` |
| Dashboards and app UI | Watermelon `/dashboards`. shadcn Blocks and `sidebar`, `data-table`, `chart`. 21 `dashboard` (520), `table`, `stat`. UL `saas-dashboard`. HorizonX `kurage-dashboard`, `trading-dashboard`, `aurora-dashboard`, `nexusflow-dashboard` (paid) |
| Charts | shadcn `/charts`. AM Mono Charts (30 single-ink charts and heatmaps). 21 `data-visualization`. Load `dataviz` before building any |
| Marketing sections (pricing, FAQ, testimonials, CTA, footer) | 21 tags `pricing-section` (198), `testimonials` (135), `cta` (381), `features` (222), `footer` (108), `faq`. AC blocks (23 families). UL content-blocks. VG `pricing-section`, `pricing-tiers`, `faq-accordion`, `testimonials-card`, `animated-footer`. MU `tweet-card`, `animated-list`, `avatar-circles` |
| Sign-in and forms | 21 `sign-in` (100), `form` (1.9K), `input`. AC `signup-form`, `placeholders-and-vanish-input`, `file-upload`, `gooey-input`. UL `auth`, `forms`, `file-uploads`. shadcn `field`, `input-group`, `input-otp` |
| Whole page templates | AC templates (17) and pages (5), mostly paid. MU templates (9, mostly Pro). 21 `/community/templates`. UL `complete-landing-pages`. HorizonX `/explore` (paid). Craftwork `/catalog/coded-templates` (paid) |
| Many needs at once, from one place | Craftwork `/components` (1,457 React and HTML components by category, drawn from several libraries). 21 tags. shadcn `/docs/directory` |
| Icons, illustrations, fonts, textures | Craftwork `/catalog/icons`, `/illustrations`, `/fonts`, `/graphics`, plus `/3d-models` and `/shaders`; free items at `/catalog?filterByPrice=free`. HorizonX `/icons`, `/textures`, `/logos`, `/sounds`. AU animated `lucide-icons`, `hugeicons`. 21 `/community/icons` |

## Fitting notes from real use

Things learned by installing components into a real project (a pixel-art, square-cornered brand on Vite, React 19 and Tailwind v4). Add to this list whenever a component is tried.

- **The shadcn CLI needs a `components.json`.** In a project without one, write a minimal file first (style, `tsx`, the CSS file, aliases), then `npx shadcn@latest add @react-bits/<Name>-TS-TW`. With aliases set, React Bits files land in `src/components/` and the CLI leaves the stylesheet alone.
- **React Bits text and number components pull in `motion`.** `DecryptedText` and `CountUp` import from `motion/react`; the first one added about 48 kB gzipped to the shared bundle. Canvas components (`PixelCard`, `PixelTransition`, `FaultyTerminal`, `LetterGlitch`) add no dependency.
- **React Bits components ship their own look.** `PixelCard` has a fixed 300 by 400 size, a 24px radius, a gradient surface and soft shadows baked into its class string. To fit a grid cell and a square brand: `radius={0} glow={0} spotlight={0} intro={false}` and a `className` with `!w-auto !h-auto !place-items-stretch !bg-none !shadow-none`. Give `colors` from the brand's darkest tones or the pixels fight the text on top.
- **`PixelTransition` can be driven from state.** It defaults to hover, but it takes `active` (controlled). Leave `onActiveChange` off and hover does nothing. Pass `aspectRatio="auto"` and a height through `className` to drop the square box. Its two layers are absolutely positioned, so the wrapper needs a real height. The wrapper has `tabIndex={0}`; when it only wraps other controls, remove that tab stop. Patterns: `random`, `dither`, `ripple`, `wipe`.
- **Full-bleed glyph backgrounds need turning down.** `FaultyTerminal` behind real content works at about 25% opacity with flicker, curvature, chromatic aberration and mouse reaction all off. `LetterGlitch` at low density reads as stray specks, not texture; it wants to be the main event or not there.
- **Mount heavy effects on approach, not on load.** With a WebGL background, two canvas cards and an animated heading all imported up front, Lighthouse scored the landing page 49 on phone (3.9s of blocked main thread). Loading each with `React.lazy` behind an IntersectionObserver (400px margin), with the plain text, card or still background as the fallback, took it to 98 and dropped the shared script from 119 kB to 78 kB gzipped. The server-rendered HTML keeps the plain form, so nothing is lost for search.
- **A late web font shifts mono numbers.** Stat tiles set in a self-hosted mono font moved the dashboard's layout when the file arrived (CLS 0.10). Preloading the weight used above the fold and adding a `size-adjust` fallback face matched to the font's advance width brought it to 0.001.
- **Every React Bits canvas component already honours reduced motion.** Check for `prefers-reduced-motion` in the file before wrapping it again.
- **21st shader components are large.** The Paper Shaders "Dithering" components are one zero-dependency file with a general shader inside (about 500 lines). For one fixed look, take the noise and dither idea into a small purpose-built shader, map it to the brand ramp, and credit the source in the file.
- **Aceternity interactions can be code-locked.** On 2026-12-12 the Code tab of `/interactions/gooey-waitlist` showed a lock, so treat the interactions set as idea-only unless the user has All-Access. The pill-opens-into-a-field idea rebuilds cleanly in Motion with `AnimatePresence mode="popLayout"` and a `scaleX` spring.
- **Shared-layout text needs `layout="position"`.** Moving words from a paragraph into a list with `layoutId` works when both ends are `inline-block` at the same font size and use `layout="position"`; without it the text stretches mid-flight. Never put opacity on an ancestor of the travelling element.
- **Never call `loseContext()` in a React effect cleanup for a canvas that stays mounted.** In dev, StrictMode runs the effect twice on the same canvas; the second `getContext("webgl")` returns the lost context and Chrome paints the canvas opaque white with a broken-image icon. Delete the program and buffers instead.
- **An intro curtain must not hide the LCP text.** With a full-screen intro over a client-rendered page, keep the hero headline and subtext painted underneath (no `opacity: 0` while waiting) and let the curtain do the reveal. On a Vite + React + Motion landing page this, plus mounting below-the-fold sections on `requestIdleCallback` and starting the WebGL loop after the intro, took phone Lighthouse from 77 to 94 (blocking time 610 ms to 40 ms).
- **The built-in browser pane throttles timers and rAF when it is not on screen.** Animations look stalled and lazy canvases never fade in. Judge motion in Chrome; use the pane for layout, viewport presets and DOM checks.
- **Licences read so far.** React Bits: MIT with a Commons Clause (use inside a product is fine, reselling the components is not). amicro, Watermelon, GSAP skills: MIT. Paper Shaders: Apache-2.0. Others: check the repository before shipping.

## Site skills, MCP servers and CLIs

Several sites ship tooling for coding agents. "Installed" in the last column describes the machine this catalog was written on, on the date given; `/design-conductor doctor` says what is on the current one. Installing one changes the user's setup, so anything the doctor does not find still needs the user's go-ahead. Read a skill's files before installing it: a skill is instructions the agent will follow.

| Site | Agent skill | MCP server | Status and notes |
|---|---|---|---|
| GSAP | `greensock/gsap-skills`: `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-frameworks`, `gsap-performance`, `gsap-utils` (MIT) | none read | **Installed** 2026-12-11. Their descriptions say to recommend GSAP by default; the tool choice in `techniques.md` still decides |
| Animate UI | `npx skills add imskyleen/animate-ui` (also a Claude Code plugin) | `/docs/mcp` (not read) | **Installed** 2026-12-11. Carries its motion rules, a component catalog, recipes and one helper script that prints a spring as CSS |
| shadcn/ui | `pnpm dlx skills add shadcn/ui` (`shadcn`, `migrate-radix-to-base`) | `npx shadcn@latest mcp` | Not installed. The local `shadcn-ui` skill is a different, older one; the official skill reads `components.json` |
| Motion | AI Kit: `npx motion-ai` (a `/motion` skill plus sub-skills `animate`, `add-component`, `css-spring`, `docs`, `performance-audit`, `transition-preview`, `upgrade`) | set up by the same installer | Not installed. The installer is interactive and edits several agents' configs; most sub-skills lean on its MCP server, and some need Motion+ and a sign-in |
| amicro | `npx skills add Subhan-code/Amicro--Micro-transitions-`, add-on `-s amicro-design-system` | none read | Not installed. The design-system skill is written for work inside the amicro repository and carries amicro's own palette and tokens |
| 21st.dev | `21st:*` plugin skills | 21st MCP (`find`, `show`, `create`, `check`, `more`) | **Installed** as a plugin. Skills index at `/.well-known/skills/index.json` |
| Magic UI | none read | `pnpm dlx @magicuidesign/cli@latest install <client>` | Not installed. Also reachable through the shadcn registry as `@magicui` |
| Watermelon UI | none read | `claude mcp add --transport http watermelon https://mcp.watermelon.sh/mcp` (no key) | Not installed. Tools: `search`, `get_inspiration`, `get_component`, `compose_page`, `list_categories`. Public read-only API at `/api/docs` |
| vgpu | docs built for agents | `npx vgpu mcp --project-from-cwd` | Not installed. `npx vgpu examples` lists and copies examples without it |
| Mobbin | none read | Streamable HTTP with OAuth, Pro plans and up | Not installed. Needs the user's paid account |
| Craftwork | `/skills`: a directory of 114 design skills by many makers | `npx -y @craftwork-design/wizard@latest` (also `craftwork-wizard mcp add`) | Not installed, not tested. Read on 2026-12-23. Connecting is free; Pro opens every pack |
| UI Lora | none read | docs page now sits behind sign-in | Not read |
| React Bits | Pro "Agent Kit" (35 agent skills) | free MCP page now shows the Pro offer | Paid; not read |
| getdesign.md | none read | `/mcp` | Not read |
| HorizonX | none read | `/mcp`, with membership | Not read |
| Anime.js | `/documentation/editor/coding-agents` (using the visual editor with an agent) | none read | Not read |

## React Bits

`reactbits.dev/<category>/<slug>`. Install: `npx shadcn@latest add @react-bits/<PascalName>-TS-TW` (or `-JS-CSS`, `-JS-TW`, `-TS-CSS`). 221 free components.

- **text-animations (33):** tech-text, text-loop, masked-heading, particle-text, split-flap-text, warp-text, stroke-text, depth-text, fold-text, echo-text, split-text, blur-text, circular-text, text-type, shuffle, shiny-text, text-pressure, curved-loop, fuzzy-text, gradient-text, falling-text, text-cursor, decrypted-text, true-focus, scroll-float, scroll-reveal, ascii-text, scrambled-text, rotating-text, glitch-text, scroll-velocity, variable-proximity, count-up
- **animations (39):** neon-logo, crystalized-ball, electric-logo, dither-veil, glow-cursor, scroll-expand, ripple-distortion, elastic-mesh, swarm-cursor, halftone-reveal, pixel-swap, cursor-grid, animated-content, fade-content, electric-border, orbit-images, pixel-transition, glare-hover, logo-loop, target-cursor, laser-flow, ghost-cursor, gradual-blur, click-spark, magnet, strands, sticker-peel, pixel-trail, cubes, metallic-paint, noise, shape-blur, crosshair, image-trail, ribbons, splash-cursor, meta-balls, blob-cursor, star-border
- **components (48):** holo-card, circular-carousel, flex-carousel, infinite-spiral, depth-carousel, morph-slider, drift-wall, accordion-gallery, specular-button, option-wheel, curved-input, line-sidebar, animated-list, scroll-stack, bubble-menu, magic-bento, circular-gallery, reflective-card, card-nav, stack, fluid-glass, pill-nav, tilted-card, masonry, glass-surface, dome-gallery, chroma-grid, folder, staggered-menu, model-viewer, lanyard, profile-card, dock, gooey-nav, pixel-card, carousel, spotlight-card, border-glow, flying-posters, card-swap, glass-icons, decay-card, flowing-menu, elastic-slider, counter, infinite-menu, stepper, bounce-cards
- **micro (34):** shredder, paper-crumple, tear-ticket, flip-card, branched-menu, folder-float, refine-frame, thought-line, voice-pill, slosh-gauge, prompt-bar, swipe-toast, sling-button, bell-toggle, call-chip, status-mark, glide-select, swipe-row, jelly-radio, comet-dial, wake-slider, code-slots, dodge-field, lattice-loader, scrub-field, fuse-button, warm-tooltip, slide-commit, rubber-segment, pulse-heart, spring-check, peek-rating, hold-button, squish-switch
- **backgrounds (67):** heatwave, line-spiral, neon-glyphs, holo-mosaic, gradient-ascii, flux-lines, pattern-waves, micro-slats, shape-waves, aero-shards, ghost-fibers, crt-warp, molten-metal, gradient-waves, web-threads, topography, light-tunnel, sliced-waves, acid-squares, scanner, ferrofluid, lightfall, liquid-ether, prism, dark-veil, light-pillar, antigravity, silk, floating-lines, side-rays, light-rays, pixel-blast, color-bends, line-waves, radar, soft-aurora, magic-rings, aurora, plasma, plasma-wave, particles, gradient-blinds, grainient, grid-scan, beams, pixel-snow, lightning, prismatic-burst, galaxy, dither, faulty-terminal, ripple-grid, dot-field, dot-grid, threads, hyperspeed, iridescence, waves, magnet-lines, grid-distortion, ballpit, orb, letter-glitch, grid-motion, shape-grid, liquid-chrome, balatro
- **Pro (paid, `/pro`):** advertised as 255 components, 400 blocks, 300 app UI screens, 18 templates and an Agent Kit with 35 agent skills.

## amicro

One page per category: `/buttons`, `/morphing`, `/cards`, `/carousels`, `/loaders`, `/mono-charts`, `/animations`, `/3d`, `/text-animations`. Install: `npx shadcn@latest add @amicro/<name>` after adding the registry (`"@amicro": "https://amicro.vercel.app/r/{name}.json"`), or `npx shadcn@latest add https://amicro.vercel.app/r/<name>.json`. The site says 160+ components; MIT.

- **Buttons (36):** icon and label buttons, each with one interaction: Download for Mac (slide arrow), Star on GitHub (sparkle), Deploy App, Copy Hash, Share, Preview, Search, Theme, Microphone, Camera, Volume, Lock, Directory, Visibility, Download, Upload, Account, Submit, Edit, Network, Power, Expand (all morph), Sponsor (pulse), Settings and Reload (rotate), Delete (shake), Subscribe (ring), Save Later, Like, Favorite (colour morph), Glare Shine, Text Reveal, Magnetic Field, Expand Ring
- **Morphing (11):** Dynamic Island, Add to Cart Morph, Play / Pause Morph, Cartoon Shapes to Heart, Search Expand, Squircle to Circle, Diamond to Squircle, Capsule to Square Stretch, Kinetic Jelly Skew, Organic Fluid Blob, Kinetic Star Cross
- **Card Spreads (9):** ARC (5 Cards), ARC (7 Cards), Long ARC, Linear Spread, Corner Fan, Stamp Arc (Adjustable), Cascade Stagger Fan, Scatter Desk Deal, Wheel Radial Fan
- **3D Carousels (2):** CoverFlow Carousel, Time Machine Stack
- **Loaders (about 110):** Physics & Simulation (1: Wave Physics); Dots & Pulses (24, for example Pulse Dots, Liquid Dots, Grid Dots, Ripple Effect, Apple Breathe, Spring Matrix, Magnetic Dots, Morph Ring); Rings & Spinners (30, for example Classic Spinner, Comet Spinner, Radar Sweep, Gears, iOS Spinner, Dashed Spiral, Haptic Ring); Bars & Waves (19, for example Bar Cascade, Siri Wave, Apple EQ, Waveform, Sound Wave); Geometric Shapes (35, for example Flip Square, Newton's Cradle, Pendulum, Hexagon Spinner, Hourglass, Diamond Grid)
- **Mono Charts (30):** single-ink charts with rounded geometry: activity heatmaps (emerald, sky blue, violet), Mono Rounded Spline Line, Mono Rounded Pill Pillars, Mono Curved Wave Area, Mono Rounded Donut Ring and more
- **Animations (67):** small physical metaphors, for example macOS Spring Dock, Card Stack Peel, Corner Dog-Ear Peel, Split Gate Reveal, Origami Envelope Unfold, Sticky Note Peel, Receipt Ticker Print, Circuit Trace Draw, Roller Blind Drop, Liquid Droplet Squish, Geometric Iris Shutter, Slinky Coil Spring, Domino Cascade Fall, Magnetic Snap Disks
- **3D (4):** 3D Dither Lab Book, Interactive 3D Carousel, CoverFlow 3D Carousel, Time Machine Depth Stack
- **Text Animations (7):** Scramble Text Decoder, Text FX Library (6), Focus Blur Links, Staggered Wave Reveal, Ambient Gradient Shimmer, Mechanical Typewriter, 3D Perspective Word Flip

## Magic UI

`magicui.design/docs/components/<slug>`. Install: `pnpm dlx shadcn@latest add @magicui/<slug>`. 78 components.

- **Components:** marquee, terminal, hero-video-dialog, bento-grid, animated-list, dock, globe, tweet-card, orbiting-circles, avatar-circles, icon-cloud, lens, pointer, smooth-cursor, progressive-blur, dotted-map
- **Special effects:** animated-beam, border-beam, shine-border, magic-card, glare-hover, meteors, confetti, particles, animated-theme-toggler
- **Animations:** blur-fade
- **Text:** text-animate, typing-animation, line-shadow-text, aurora-text, video-text, number-ticker, animated-shiny-text, animated-gradient-text, text-reveal, dia-text-reveal, hyper-text, word-rotate, scroll-based-velocity, sparkles-text, morphing-text, spinning-text, highlighter, text-3d-flip
- **Device mocks:** safari, iphone, android
- **Buttons:** rainbow-button, shimmer-button, ripple-button
- **Backgrounds:** flickering-grid, animated-grid-pattern, retro-grid, ripple, dot-pattern, grid-pattern, hexagon-pattern, striped-pattern, interactive-grid-pattern, light-rays, noise-texture, floating-3d-particles, dither
- **Community:** shiny-button, file-tree, code-comparison, scroll-progress, neon-gradient-card, comic-text, kinetic-text, cool-mode, pixel-image, pulsating-button, warp-background, interactive-hover-button, animated-circular-progress-bar, backlight, glyph-matrix
- **Templates (`/docs/templates/<slug>`, mostly Pro):** codeforge, agent, devtool, mobile, saas, startup, portfolio, changelog, blog

## Aceternity UI

`ui.aceternity.com/components/<slug>`. Install: `npx shadcn@latest add @aceternity/<slug>`. 114 components.

- **Backgrounds and effects:** dotted-glow-background, background-ripple-effect, sparkles, background-gradient, background-gradient-animation, wavy-background, background-boxes, background-beams, background-beams-with-collision, background-lines, aurora-background, meteors, glowing-stars-effect, shooting-stars-and-stars-background, vortex, background-cubes-grid, liquid-glass, cloud-shader, chromatic-image, spotlight, spotlight-new, canvas-reveal-effect, svg-mask-effect, tracing-beam, lamp-effect, grid-and-dot-backgrounds, glowing-effect, google-gemini-effect, noise-background, dither-shader, scales, webcam-pixel-grid, pixelated-canvas, ascii-art
- **Cards:** 3d-card-effect, evervault-card, card-stack, card-hover-effect, wobble-card, expandable-card, card-spotlight, focus-cards, infinite-moving-cards, draggable-card, comet-card, glare-card, direction-aware-hover, tooltip-card, text-reveal-card
- **Scroll and parallax:** parallax-scroll, sticky-scroll-reveal, macbook-scroll, container-scroll-animation, hero-parallax, parallax-hero-images, timeline
- **Text:** canvas-text, encrypted-text, layout-text-flip, colourful-text, squiggly-text, text-generate-effect, typewriter-effect, flip-words, text-hover-effect, container-text-flip, hero-highlight, text-flipping-board
- **Buttons, loaders, inputs:** magnetic-button, tailwindcss-buttons, hover-border-gradient, moving-border, stateful-button, image-generation-loader, multi-step-loader, loader, signup-form, placeholders-and-vanish-input, file-upload, gooey-input
- **Navigation and overlays:** notch, floating-navbar, navbar-menu, sidebar, floating-dock, tabs, resizable-navbar, sticky-banner, animated-modal, animated-tooltip, link-preview
- **Media, layout, data:** images-slider, images-badge, carousel, apple-cards-carousel, animated-testimonials, layout-grid, bento-grid, container-cover, compare, code-block, keyboard, terminal, lens, following-pointer, pointer-highlight
- **3D and maps:** github-globe, world-map, 3d-globe, 3d-pin, 3d-marquee
- **Free block packs:** feature-sections-free, cards-free, hero-sections-free
- **Interactions (`/interactions/<slug>`, 19):** preview-slider, burn-carousel, liquid-carousel, pixel-prompt-button, direction-aware-selection, image-wave, paper-plane-globe, paper-plane-send, fluid-notch, matrix-trail, speed-counter, gooey-waitlist, compare-slider, infinite-card-grid, grid-zoom-image, hover-image-links, gravity-trail, disintegrating-gallery, image-particles
- **Blocks (`/blocks/<family>`, 23 families):** hero-sections, shaders, illustrations, logo-clouds, bento-grids, cta-sections, testimonials, team-sections, empty-states, feature-sections, pricing-sections, cards, navbars, footers, login-and-signup-sections, contact-sections, blog-sections, blog-content-sections, faqs, sidebars, stats-sections, backgrounds, text-animations
- **Templates (17), pages (5), labs (5):** mostly paid; `labs` holds one-off recreations (svg-path-morphing, interface-crafts-cards, fey-cards).

## Animate UI

`animate-ui.com/docs/...`. Install with its CLI (`npx @animate-ui/cli@latest ...`); the `animate-ui` skill is installed and knows when to run it.

- **Base UI primitives (`/docs/primitives/base-ui/<slug>`, 28):** accordion, alert-dialog, checkbox, collapsible, combobox, context-menu, dialog, drawer, dropdown-menu, hover-card, menubar, navigation-menu, pagination, popover, preview-link-card, progress, questionnaire, radio-group, select, sheet, sidebar, slider, switch, tabs, toast, toggle, toggle-group, tooltip
- **Animate UI primitives (`/docs/primitives/animate-ui/<slug>`, 48):** carousel, code-block, input-otp, avatar-group, bottom-navigation, cursor, github-stars, motion-grid, page-transition, pinned-list, scroll-progress, spring; buttons: button, copy-button, flip-button, github-stars-button, icon-button, liquid-button, ripple-button, theme-toggler-button; texts: gradient-text, highlight-text, morphing-text, rolling-text, rotating-text, shimmering-text, sliding-text, splitting-text, swapping-text, typing-text, counting-number, scrolling-number, sliding-number; effects: auto-height, blur, click, effect, fade, highlight, image-zoom, magnetic, particles, scroll-fade, shine, slide, theme-toggler, tilt, zoom
- **Backgrounds (`/docs/backgrounds/<slug>`, 9):** bubble, fireworks, glyph, gradient, gravity-stars, hexagon, hole, stars, topography
- **Icons:** animated sets for lucide-icons and hugeicons
- Also: `/docs/vue`, `/docs/accessibility`, `/docs/mcp`.

## Vengeance UI

`vengenceui.com/components/<slug>`. Install: `npx shadcn@latest add @vengeanceui/<slug>`. 81 components.

- **Buttons:** liquid-button, my-animated-button, candy-button, pop-button, generate-button, radial-glow-button, social-flip-button, liquid-metal, creepy-button, corner-button
- **Text and motion:** animated-number, stats-counter, flip-text, flip-fade-text, liquid-text, morph-text, ascii-glitch-ripple, stagger-text, gooey-text-reveal
- **Interactive:** image-collage, interactive-book, share-sheet, tap-reveal, model-viewer, image-trail, perspective-carousel, cylinder-carousel, diagonal-carousel, ripple-displacement-slider, scroll-dissolve-reveal, pixelated-image-trail, interactive-keyboard, typing-keyboard, solar-system, interactive-particles, music-player, verse-cards, circular-gallery, books-showcase
- **Layout and cards:** agent-bento-grid, expandable-bento-grid, staggered-grid, image-scatter, glow-border-card, testimonials-card, voice-testimonials, highlight-grid, research-bento-grid, team-reveal-grid, pricing-section, pricing-tiers, why-us-bento, cursor-card, elastic-stack
- **Tooltip and marquee:** logo-slider, stacked-logos, masked-avatars, image-reveal-list, faq-accordion, shared-tooltip-avatars, magnetic-spotlight-marquee, animated-tooltip
- **Loaders:** kinetic-text-loader
- **Navbar and docs:** glass-dock, spotlight-navbar, notch-navbar, mega-menu-navbar, gooey-search, animated-footer, awwwards-nav, search-modal, line-hover-link, folder-preview
- **Backgrounds:** wave-grid-background, aurora-hero, fluid-morph-bg, twisting-ribbon, animated-rays, perspective-grid, light-lines, liquid-ocean

## UI Lora

`uilora.com/get-started/web/components/<group>/<family>`. Install: `npx uilora@latest add <component>`. The site says 550+ components; full code needs a sign-in, and so does the MCP page. Families, not single components:

- **crazy-components (12):** 404, dig-hole, image-slider, flower-animation, image-trail-effect, liquid-reveal, prism, russian-website, sketchy-line, slider-page, neon-ribbon, grid-distortion
- **core-landing-pages:** hero-sections, complete-landing-pages, startup-landing, saas-dashboard, agency-portfolio, auth
- **backgrounds-visuals (Pro):** backgrounds (raw-sketch-hero, liquid-reality-hero, liquid-chrome-hero, hacker-mode-hero, molten-glass-hero), gradients-packs, blurred-backgrounds, pattern-backgrounds, noise-texture
- **navigations-structure:** navbars, footers, mega-menus, chat-ui
- **ui-components:** forms, buttons, cards, toasts, file-uploads, modals-design
- **grids-layouts:** bento-grids, feature-grids, gallery-grids, masonry-grids
- **media:** image-galleries, light-boxes, video-players, testimonials-media
- **content-blocks:** feature-sections, testimonials, stats-sections, pricing, faq, timeline, pagination
- **animations-motion:** skeletons-loader, parallax-scroll, scroll-reveals, text-animations, magnetic-cursor, 3d-transforms
- **special-elements:** accordions, tabs, carousels, badges, avatars, breadcrumbs, selector, tables
- Mobile (React Native, Expo): `/get-started/mobile/components`.

## Watermelon UI

`ui.watermelon.sh`. MIT, no sign-up. On 2026-12-23 the site did not load from this machine (the address did not resolve, twice), so this entry is still the read of 2026-12-11; its GitHub repository still names the same address, and now also holds plugin folders for Claude Code, Codex and Cursor. Its `llms.txt` says the catalog holds 800+ source-backed examples, including 130+ animated components.

- **Animated components by category (`/animated-components/category/<slug>`, 26):** accordian, action, buttons, cards, carousel, choice-chips, dialog, disclosure, dropdown, filters, inputs, interaction, lists, map, marketing, media, micro-interaction, navigation, pagination, popover, scheduler, sliders, tabs, toggle, tooltip, widgets
- **Also:** `/blocks` (page sections), `/dashboards`, `/templates`, `/free`, `/guides`.
- **Structured access:** `/api/catalog/summary` and `/api/catalog/entries?kind=blocks` (read-only JSON, no key), `/openapi.json`.

## shadcn/ui

`ui.shadcn.com/docs/components/base/<slug>`. Install: `npx shadcn@latest add <slug>`.

- **Components (66):** accordion, alert, alert-dialog, aspect-ratio, attachment, avatar, badge, breadcrumb, bubble, button, button-group, calendar, card, carousel, chart, checkbox, code-block, collapsible, combobox, command, context-menu, data-table, date-picker, dialog, direction, drawer, dropdown-menu, empty, field, hover-card, input, input-group, input-otp, item, kbd, label, marker, menubar, message, message-scroller, native-select, navigation-menu, pagination, popover, progress, questionnaire, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, spinner, switch, table, tabs, textarea, toast, toggle, toggle-group, tooltip, trace, typography
- **AI Elements (`/docs/ai-elements/base/<slug>`, 21):** chain-of-thought, chat, checkpoint, confirmation, context, file-tree, inline-citation, message, model-selector, plan, prompt-input, queue, reasoning, sources, stack-trace, subagent, suggestion, task, terminal, test-results, tool
- **Utilities:** scroll-fade, shimmer. **Forms:** react-hook-form, tanstack-form, formisch.
- **Registry docs (`/docs/registry/...`):** namespaces, registry directory, MCP server, authentication. `/docs/directory` lists third-party registries (most libraries in this file are in it).

## 21st.dev

Its `llms.txt` says 12,000+ components. Browse a tag at `21st.dev/community/components/s/<tag>`; add `.md` to a component, tag, author or library URL for a light markdown version. Tags with the counts shown on the page:

- **Marketing:** hero (1.4K), features (222), pricing-section (198), testimonials (135), cta (381), footer (108), clients (12), faq, comparison, team, announcement, animated-hero
- **Visual:** shader (732), background (587), gradient, border, text (656), image, video, gallery (370), globe, map, marquee, cursor
- **App UI:** dashboard (520), ai-chat (528), sign-in (100), sign-up, navigation-menu (621), sidebar, menu, dock, table, data-visualization, stat, onboarding, profile, empty-state, notification, file-tree, timeline, steps
- **Controls:** button (1.8K), card (1.5K), form (1.9K), input, textarea, select, checkbox, radio-group, toggle, slider, date-picker, calendar, upload-download, search, chip, badge, avatar, accordion, tabs, modal, popover, dropdown, tooltip, toast, alert, progress, spinner, pagination, scroll-area, carousel, list, link, number, icon, hook, grid
- **Other sections:** `/community/templates`, `/community/themes`, `/community/apps`, `/community/icons`, `/community/libraries` (whole libraries such as Magic UI are mirrored here).

## Motion examples

Read again on 2026-12-23. `motion.dev/examples/<platform>-<name>`. 559 examples; some are Motion+ only. Platform filter: React, JavaScript, Vue, Svelte, Three.js, vgpu. Each example now carries a MotionScore grade, and the page filters by it (S 209, A 191, B 103, C 55, D 1), which is a quick way to find the well-built ones.

Categories with counts: 3D 22, Base UI 13, Basics 112, Buttons 19, Carousel 30, Clerk 4, Cursor 26, Dialog 11, Experimental 13, Forms 9, FX 19, Gallery 28, Game UI 2, Heros 2, Interactions 21, Layout animations 12, Lenis 2, Lists 11, Loading 26, Navigation 15, Overlays 5, Page transitions 26, Radix 30, Scroll 16, Studio SDK 1, Text 55, Ticker 18, View 11. There are also Tutorial, Motion+ and Favourites filters.

Useful families by name: `*-split-text-*`, `*-typewriter-*`, `*-stagger-*`, `*-fx-*` (flare, spin-blur, motion-blur, tilt-shift, rack-focus, depth-deck), `react-gallery-*` (about 28 layouts: coverflow, helix, ring, sphere, stack, runway), `*-pinch-*`, `*-press-*`, `*-drag-*`, `react-animate-suspense-*`, `js-three-*`, `js-vgpu-*`, `*-lenis-smooth-scroll`.

Docs worth knowing (`motion.dev/docs/<slug>`): `react-layout-animations`, `react-scroll-animations`, `react-animate-presence`, `react-transitions`, `react-svg-animation`, `scroll`, `spring`, `stagger`, `text-animation`, `svelte`, `three`, `vgpu`, `studio`, `ai-kit`, `performance-doctor`, and `gsap-vs-motion` for the comparison. Elsewhere on the site: `/made` (sites built with Motion), `/magazine`, `/changelog`.

## GSAP

Read again on 2026-12-23. All plugins are free. The `gsap-*` skills carry the API detail.

- **Plugins (`gsap.com/docs/v3/Plugins/<Name>`, 19, unchanged):** ScrollTrigger, ScrollSmoother, SplitText, Flip, ScrollToPlugin, ScrambleTextPlugin, TextPlugin, DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin, MotionPathHelper, Draggable, InertiaPlugin, Observer, Physics2DPlugin, PhysicsPropsPlugin, GSDevTools, EaselPlugin, PixiPlugin
- **Eases:** SteppedEase, CustomEase, CustomWiggle, RoughEase, SlowMo, ExpoScaleEase, CustomBounce
- **Core:** Tween, Timeline, `gsap.context()`, `gsap.matchMedia()`, `gsap.ticker()`, and 17 utility methods (clamp, mapRange, interpolate, snap, wrap, distribute, pipe and others)
- **Product pages, each with live demos:** `/core/`, `/scroll/`, `/svg/`, `/ui/`, `/text/`. `/showcase/` is the gallery of sites built with GSAP, and the place to look for scroll ideas.
- **Guides (`gsap.com/resources/<slug>`):** `get-started`, `React`, `frameworks`, `a11y` (reduced motion and accessible animation), `st-mistakes` (ScrollTrigger mistakes), `mistakes`, `fouc` (flash of unstyled content), `immediaterender`, `position-parameter`, `keyframes`, `svg`, `Webflow`, `Wordpress`, and under `getting-started/`: `Easing`, `Staggers`, `timelines`, `control`. Read `a11y`, `st-mistakes` and `fouc` before shipping a scroll build.

## Anime.js

Read again on 2026-12-23; the documentation showed version 5.1.0. `animejs.com/documentation/<module>`, about 430 pages.

- **Modules, with the number of pages under each:** animation (71), timeline (50), draggable (46), utilities (44), text (38), events (33), timer (33), layout (29), web-animation-api (17), scope (14), engine (13), animatable (11), easings (7), adapters (7), editor (7), getting-started (5), svg (4).
- **Text:** `splittext`, `scrambletext`. **SVG:** `morphto`, `createdrawable`, `createmotionpath`. **Scroll:** `events/onscroll`.
- **Layout** (animates between layout states, the counterpart of Motion's layout animations): `usage`, `layout-settings`, `states-parameters`, `layout-methods`, `layout-id-attribute`, `layout-callbacks`, `layout-properties`, `common-auto-layout-gotchas`.
- **Adapters:** `threejs-adapter`. **Getting started:** `installation`, `module-imports`, `using-with-vanilla-js`, `using-with-react`.
- **Editor** (`animejs.com/editor`, a visual timeline editor): `getting-started`, `interface`, `editing-values`, `timeline-editing`, `saving`, and `coding-agents` for use with an agent.
- **Also on the site:** `/learn` (lessons), `/animatorkit`, `/account` (sign-in; not opened).

## vgpu

Read again on 2026-12-23. By Vercel Labs (`github.com/vercel-labs/vgpu`). `vgpu.sh/examples/<slug>`, now 65 examples (40 on 2026-12-11), filterable by category: geometry, lighting, post, raytracing, simulation, sky, terrain, text, water. Copy one with `npx vgpu examples`. New sections: `/registry` and `/primitives`.

- **Scenes added since the first read (26, mostly full environments):** after-rain, ashfall, burning-stag, campfire, city-at-dusk, courtyard, curl-smoke, distance-field-garden, eroded-island, evening-gust, glowing-type, golden-hour-valley, honey-pancakes, liquid-metal-foundry, night-street, path-traced-sculpture, planet-from-orbit, realistic-ocean, reef, rocky-coast, slime-creature, still-life, studio-turntable, undertow, wind-meadow, chrome-logo
- **Still there (39):** physical-ui, mechanical-garden, marble-machine, kinetic-sculpture, modular-city, spring-choreography, liquid-layout, spiral-galaxy, glass-sculpture, video-to-texture, matcap, holographic-card, typegpu-liquid-glass, atmosphere, adaptive-quality, particle-orbit, tsl-exports, three-tsl, clipping, optimized-black-hole, glass-fractal, agent-radiance-cascades, air-painting, mnist-classifier, depth-estimation, nextjs-flare, radiance-cascades, transmission, environment-map, earth, raymarched-fractal, fft-ocean, black-hole, batch-rendering, instanced-rendering, anti-aliasing, triangle-led-front, fluid, gradient
- **Gone:** `fft-ocean-surface` is no longer listed; `realistic-ocean` and `fft-ocean` cover it.
- **For hero backgrounds, start with:** `gradient`, `fluid`, `curl-smoke`, `glowing-type`, `chrome-logo`, `holographic-card`, `typegpu-liquid-glass`. The full scenes are heavy; treat them as showpieces and measure.

## getdesign.md

Read again on 2026-12-23. The website catalog has grown to 750+ analyses (479 on 2026-12-11), over 46 pages at `/design-md?page=N`. Each brand is at `/<brand>` with its file at `/<brand>/design-md`. The free set is still 135 `DESIGN.md` files; there is now also a "Private DESIGN.md" option.

- **Category pages (`/designs/<category>`, 9):** `productivity-saas`, `ai-ml`, `developer-tools`, `backend-devops`, `design-creative`, `fintech`, `ecommerce-retail`, `media-consumer`, `automotive`. Entries show the brand's typeface and the month they were last updated.
- **Paid side (DESIGN.md Pro, one membership):** website, mobile-app, video (254+) and slide templates, OG image templates (870), product launch videos (1,119), `/backgrounds` (animated backgrounds), `/starter-kits`, and Canvas, Slides and Video Studio tools. `/pricing` says it starts free; read the price there, not here.
- **Other:** `/mcp` (their MCP server), `/request` (ask for a site to be analysed).

## awwwards

Every filter is a path under `/websites/`:

Read again on 2026-12-23: the filter list had 200 paths.

- **Awards:** nominees, sites_of_the_day, sites_of_the_month, sites_of_the_year, honorable, developer. Yearly category winners: `winner_category_typography`, `winner_category_no-code`, `winner_category_ecommerce`, `winner_category_product`, `winner_category_portfolio`, `winner_category_business-services`
- **By kind:** portfolio, e-commerce, design-agencies, business-corporate, startups, technology, fashion, luxury, architecture, real-estate, hotel-restaurant, food-drink, culture-education, film-tv, music-sound, games-entertainment, magazine-newspaper-blog, photography, art-illustration, events, sports, institutions, social-responsibility, promotional, experimental, web-interactive, mobile-apps
- **By design trait:** animation, scrolling, parallax, transitions, microinteractions, storytelling, typography, minimal, clean, colorful, retro, flat-design, fullscreen, single-page, horizontal-layout, infinite-scroll, unusual-navigation, menu-horizontal, menu-vertical, navigation, header-design, footer-design, forms-and-input, gallery, data-visualization, 404-pages, about-page, contact-page, project-page, big-background-images, filters-and-effects, gestures-interaction, sound-audio, video, 360, 3d, illustration, icons, vector, graphic-design, ui-design, interaction-design, app-style, content-architecture, copy-design, photo-video, photographic, responsive-design, social-integration, web-fonts
- **By technology:** webgl, glsl, three-js, gsap, motion, anime-js, lottie, barba-js, highway-js, locomotive-scroll, swiper, curtains, canvas-api, pixijs, p5js, matterjs, cables, d3, svg, react, next-js, vue-js, nuxt-js, svelte, astro, gatsby, 11ty, vite, tailwind, typescript, webflow, framer, readymag, wix-studio, wordpress, shopify, sanity, prismic, figma, blender, cinema-4d, after-effects, unity, unreal-engine, vr. The `framer-motion` and `gsap-animation` filters are gone; use `motion` and `gsap`
- **Other sections:** `/collections/` (curated sets by theme, the fastest way to whole-page references), `/elements/` (single UI details), `/winner-list/`, `/annual-awards/`, `/directory/` (studios), `/academy/`, `/market/` (paid templates)

## HorizonX

Read again on 2026-12-23. Paid membership for downloads. `/explore` held 549 items (521 on 2026-12-11), sortable by featured, most viewed, best of the week and newest. Filters and their sub-filters:

- **UI/UX:** app screens, dashboard, sections, components, bento grids, landing pages, hero, cards, testimonials, contact
- **Code:** landing pages, components, SaaS, hero, AI, dashboard, overlays, content, feedback, forms, navigation, e-commerce, buttons, motion, gallery, website kits, footers, login, calendar, apps, cards
- **Vibe coding:** simulators, templates, components, motion
- **Branding:** logos. **Assets:** imagery, videos, icons, illustrations. **Design systems:** templates

Other sections: `/tools`, `/svg-to-3d`, `/orbs-studio`, `/game-assets`, `/textures`, `/shaders`, `/mockups`, `/cursors`, `/logos`, `/icons`, `/3d-models`, `/3d-environments`, `/sounds`. Item pages are `/explore/<slug>`; many are WebGL heroes (`sakura-ronin-hero`, `orvane-particle-hero`, `emberline-fire-hero`, `yohaku-tunnel-hero`), dashboards, app kits and bento grids. The page showed a yearly plan with a seasonal discount; read the price at `/pricing` on the day.

## Craftwork

Read again on 2026-12-23, and it has changed the most of any site here. It is no longer only an asset marketplace:

- **`/components` (1,457 React and HTML components, new):** buttons 110, text effects 99, backgrounds 43, cards 106, navigation 94, inputs and forms 163, toggles and switches 54, loaders 170, cursors 15, carousels and marquees 26, modals and popovers 98, charts and numbers 100, images and media 57, AI and chat 77, sections 171, effects and 3D 74. It gathers several libraries in one place (Motion UI Components, Smooth UI, Magic UI, Componentry, MicroKit and more), so check each component's own source and licence.
- **`/skills` (a directory of 114 design agent skills for Claude Code and Codex, 30 marked official, new):** design direction 16, review and audit 14, motion and animation 15, mobile and native 13, design systems 7, accessibility 6, charts and data viz 6, components 5, prototypes 5, graphics and generative art 5, typography 4, colour and theming 4, React and frameworks 4, 3D and shaders 4, video 3. Several skills this conductor routes to are listed there (Anthropic, Leonxlnx, Paul Bakaus, nextlevelbuilder). A good place to look when `find-skills` comes up empty.
- **`/mcp` (their MCP server, new):** set up with `npx -y @craftwork-design/wizard@latest`. The page says connecting is free and Pro opens every pack. Not installed and not tested; ask before running it.
- **Also new:** `/3d-models`, `/shaders`, `/templates`, `/inspiration`, `/curated`, `/online-tools`, `/bundles`.
- **`/catalog/<section>` (the original marketplace):** illustrations, mockups, icons, fonts, graphics, figma, framer, webflow, coded-templates, presentations, notion, jitter, with sub-pages such as `/catalog/framer/saas`, `/catalog/figma/landing-page`, `/catalog/ui-kits/dashboard`. Free items: `/catalog?filterByPrice=free`. Terms at `/license`; full access at `/pricing`.

## Codrops

Read again on 2026-12-23. `/codrops/category/tutorials/`, `/codrops/category/articles/ui-interactions-animations-roundups/` (the periodic roundups, good for a fast scan of what is current), `/codrops/all-posts/`, `/codrops/hub/` (topic hubs: `tutorials`, `gsap-highlights`, plus by author and by tag), `/codrops/webzibition/` (site gallery), `/codrops/discover/` (handpicked tools; entries on the day included ScrollCapture, ASCII shaders and a PBR surface library). Tags worth knowing: `case-study`, `designer-spotlight`, `developer-spotlight`, `studio-spotlight`. Reuse terms are at `/codrops/licensing/`.

The front page on the day leaned on WebGPU and Blender-to-browser work: a composable particle system rebuilt for WebGPU, a 3D chess game in Three.js, a Blender-to-browser case study with paper and ribbons, and a variable-font design story. Case studies are the most useful reading before a showpiece build, because they say what the technique cost.

