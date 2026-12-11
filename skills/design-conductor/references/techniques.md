# Techniques

Playbooks for the showpiece techniques, with the way to do each one well. Read the section the design calls for; do not read the whole file for a simple task.

Facts here were checked on 2026-12-11. Browser support and library APIs move quickly, so confirm against the linked docs (or MDN's Baseline status) before relying on a specific claim.

## Contents

- [Choosing the tool](#choosing-the-tool)
- [Real glassmorphism](#real-glassmorphism)
- [Parallax and scroll-driven animation](#parallax-and-scroll-driven-animation)
- [GSAP: what to use for what](#gsap-what-to-use-for-what)
- [Motion and the Motion AI Kit](#motion-and-the-motion-ai-kit)
- [WebGL and WebGPU: what to use for what](#webgl-and-webgpu-what-to-use-for-what)
- [3D models: Blender to the browser](#3d-models-blender-to-the-browser)
- [Optimistic UI and perceived speed](#optimistic-ui-and-perceived-speed)
- [Performance budget](#performance-budget)
- [Modern CSS worth using](#modern-css-worth-using)
- [Good practices](#good-practices)
- [Current trends](#current-trends)

## Choosing the tool

Reach for the lightest tool that does the job. Each step down this list costs more bytes, more GPU and more ways to break.

| Need | Use |
|---|---|
| Hover, focus, simple enter and exit | CSS transitions, `@starting-style` |
| Scroll-linked reveal or parallax on a few elements | CSS scroll-driven animations |
| Page-to-page or state-to-state continuity | View Transitions API |
| Component animation in React (layout, gestures, springs, exit) | Motion |
| Sequenced timelines, pinning, scrubbing, text splitting, SVG morphing | GSAP |
| Framework-free timelines and SVG | Anime.js |
| Anything that needs real 3D, shaders, particles or refraction | WebGL / WebGPU (three.js, React Three Fiber, OGL) |

Use one animation library per project where possible. Motion and GSAP both in one bundle is usually a sign that nobody chose.

## Real glassmorphism

A translucent box with a blur is not glass. Real glass has thickness, bends what is behind it, and catches light on its edges. That is what separates the look from the 2021 frosted-card cliché.

**Build it in layers**

1. **Something worth refracting.** Glass over a flat colour is just a grey panel. Put it over imagery, a gradient mesh, a shader, or content that scrolls underneath.
2. **Blur and saturation.** `backdrop-filter: blur(...) saturate(...)`. Boosting saturation is what stops the panel going milky.
3. **Tint.** A low-alpha fill in the surface colour, so the glass belongs to the palette.
4. **Edge light.** A 1px border made from a gradient (bright on the side facing the light, almost transparent on the other) plus a soft inner highlight. This reads as the specular rim.
5. **Thickness.** An inset shadow for the inner bevel and a soft outer shadow to lift it off the page.
6. **Grain.** A faint noise texture kills banding and makes it feel like a material.
7. **Refraction.** The part that makes it "liquid": the background bends near the edges. Options below.

**Refraction options**

| Approach | How | Catch |
|---|---|---|
| SVG displacement | `backdrop-filter: url(#filter)` with an `feDisplacementMap` | Works in Chromium only; Safari and Firefox ignore an SVG filter in `backdrop-filter`. Needs a fallback to layers 2-6 |
| WebGL overlay | Render the backdrop to a texture and distort it in a shader (for example `liquidGL`) | Cross-browser, but costs a canvas and has to keep the texture in sync with the page |
| 3D scene glass | `MeshTransmissionMaterial` from drei inside a three.js scene | Only refracts what is inside the 3D scene, not the DOM |
| Clone mode | Duplicate the background into a clipped, filtered layer | Works everywhere, but only for static or simple backgrounds |

**References to open**

- kube.io, "Liquid Glass in the Browser: Refraction with CSS and SVG" - the physics and the displacement-map maths: `https://kube.io/blog/liquid-glass-css-svg/`
- LogRocket, "How to create Liquid Glass effects with CSS and SVG": `https://blog.logrocket.com/how-create-liquid-glass-effects-css-and-svg/`
- DEV, "Liquid Glass on the Web: 6 ways to build it with CSS and SVG" - compares the approaches: `https://dev.to/devyatov/liquid-glass-on-the-web-6-ways-to-build-it-with-css-and-svg-3m07`
- Aave design, "Building Glass for the Web" - a production team's cross-browser approach: `https://aave.com/design/building-glass-for-the-web`
- `liquidGL` (WebGL): `https://github.com/naughtyduk/liquidGL`
- Ready-made glass components: search React Bits and 21st.dev for "glass" (see `sites.md`)

**Do it responsibly**

- Text on glass must meet contrast over the worst background that can scroll under it, not the nicest one. Raise the tint or add a scrim behind text when in doubt.
- Wrap the effect in `@supports (backdrop-filter: blur(1px))` and give a solid fallback. Honour `prefers-reduced-transparency`.
- `backdrop-filter` is expensive. Keep glass surfaces few and small (nav, a card, a modal), do not animate the blur radius, and avoid full-page glass over scrolling content.
- Use it as an accent. Current practice, including after Apple's Liquid Glass, is glass on a few floating surfaces, not on everything.

## Parallax and scroll-driven animation

**Principles**

- Animate `transform` and `opacity` only. Anything that triggers layout (top, height, margin) will stutter.
- Keep depth differences small: background layers moving 10-30% slower than the foreground reads as depth; more reads as a bug.
- Two or three layers. More adds cost without adding depth.
- Scroll effects decorate the reading; they must never take the scrollbar away from the reader. Scroll-jacking is widely called out as a fading, disliked pattern.
- Under `prefers-reduced-motion`, turn parallax and scrubbed motion off and show the end state.
- Test on a real phone. Parallax that is smooth on a desktop GPU is often where mobile falls apart.

**Ways to build it**

| Tool | Use when | Notes |
|---|---|---|
| CSS scroll-driven animations (`animation-timeline: scroll()` / `view()`, `animation-range`) | Reveals, progress bars, simple parallax | Runs off the main thread. Supported in Chrome and Edge since 115, Safari 26, and Firefox 159 (October 2026), so it is Baseline newly available. Still guard with `@supports (animation-timeline: view())` for older browsers. Guide: `https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/` |
| GSAP `ScrollTrigger` | Pinning, scrubbing a timeline, horizontal sections, stacked cards | `scrub`, `pin`, `snap`. Docs: `https://gsap.com/docs/v3/Plugins/ScrollTrigger` |
| Motion `useScroll` + `useTransform` (React), `scroll()` (JS) | Scroll-linked values inside a React app | Docs: `https://motion.dev/docs/react-scroll-animations` |
| Anime.js `onScroll` | Scroll-linked timelines without a framework | Docs: `https://animejs.com/documentation/events/onscroll` |
| Lenis | Smoothed scrolling as a base for the above | `npm i lenis` (the old `@studio-freight/lenis` is deprecated). With GSAP: call `ScrollTrigger.update` on Lenis's scroll event and drive `lenis.raf` from `gsap.ticker`. Mark native-scroll areas with `data-lenis-prevent`. Repo: `https://github.com/darkroomengineering/lenis` |

Other parallax flavours: pointer parallax (layers follow the cursor; use `gsap.quickTo()` or a Motion spring so it eases), and CSS 3D parallax (`perspective` on the scroller, `translateZ` on layers) which needs no script at all.

Smooth-scroll libraries change how the page feels for everyone, including keyboard and assistive-tech users. Use one only when the design needs it, and never to force a scroll speed.

## GSAP: what to use for what

GSAP is free for everyone, including commercial use and every plugin that used to be paid (SplitText, MorphSVG, ScrollSmoother and the rest), since the 3.13 release, with Webflow's backing. Everything installs from the public package: `npm install gsap`, then `import { ScrollTrigger } from "gsap/ScrollTrigger"` and `gsap.registerPlugin(ScrollTrigger)`. Old instructions about private registries and auth tokens are outdated.

| Piece | What it does | Typical design use |
|---|---|---|
| `gsap.timeline()` | Sequences tweens with overlaps and labels | Page-load choreography, multi-step hero intros |
| `ScrollTrigger` | Ties animation to scroll position | Pinned sections, scrubbed storytelling, horizontal galleries, stacking cards, reveal on enter |
| `ScrollSmoother` | Smoothed scrolling built on ScrollTrigger | Inertial scroll with `data-speed` parallax layers |
| `SplitText` | Splits text into lines, words, characters | Staggered headline reveals, masked line-by-line intros |
| `Flip` | Animates between two layout states | Shared-element transitions, grid-to-detail, filtering and reordering |
| `Observer` | Normalises wheel, touch and pointer input | Swipe-driven sections, full-screen slide decks |
| `Draggable` (+ `InertiaPlugin`) | Drag with momentum and bounds | Carousels, sliders, throwable cards |
| `MotionPathPlugin` | Moves elements along an SVG path | Objects travelling a route as the page scrolls |
| `DrawSVGPlugin` | Animates stroke drawing | Line illustrations and logos that draw themselves |
| `MorphSVGPlugin` | Morphs one shape into another | Icon transitions, blob shapes, logo reveals |
| `ScrambleTextPlugin`, `TextPlugin` | Scramble or type text | Decoding-style headings, typewriter effects |
| `CustomEase` | Hand-drawn easing curves | Brand-specific motion feel |
| `gsap.quickTo()` | Very fast repeated updates to one property | Cursor followers, magnetic buttons, pointer parallax |
| `gsap.matchMedia()` | Scopes animations to media queries and reverts them | Different motion per breakpoint; reduced-motion variants |
| `useGSAP()` (`@gsap/react`) | React hook that scopes and cleans up | Any GSAP inside React |

**Practices**

- In React, put GSAP code in `useGSAP()` with a `scope` so everything is reverted on unmount. Leaked ScrollTriggers are the most common GSAP bug.
- Use `gsap.matchMedia()` for `(prefers-reduced-motion: reduce)` and for breakpoints, so the right version runs and the wrong one is cleaned up.
- Animate transforms and opacity. Use `autoAlpha` to combine opacity with `visibility` so hidden elements cannot be clicked or focused.
- Call `ScrollTrigger.refresh()` after layout changes (images or fonts loading, content inserted).
- With SplitText, wait for fonts to load before splitting, and revert on resize so lines re-break correctly.
- Docs: `https://gsap.com/docs/v3/`, React guide: `https://gsap.com/resources/React`, cheatsheet: `https://gsap.com/cheatsheet`.

## Motion and the Motion AI Kit

Motion (`npm install motion`, React imports from `motion/react`) is the default for animation that belongs to components: enter and exit (`AnimatePresence`), layout animation (`layout`, `layoutId` for shared elements), gestures (`whileHover`, `whileTap`, drag), springs, and scroll-linked values. Docs: `https://motion.dev/docs/quick-start`.

**Motion AI Kit** (`https://motion.dev/ai-kit`) teaches the coding agent to write Motion well:

- Install: `npx motion-ai`. The installer sets up Claude Code, Cursor, Amp, OpenCode, Gemini CLI and Copilot, or a custom folder. Source: `github.com/motiondivision/ai-kit`.
- It adds a `/motion` skill with the Motion team's own animation rules; it detects the platform and UI libraries in the project and applies the matching guidance.
- It adds an MCP server carrying the current Motion docs, with search.
- Free: the installer, the `/motion` skill (MIT), best practices and docs search. Paid (Motion+, a one-time purchase): examples search, the performance checker, CSS spring generation and the transition editor, enabled with `npx motion-ai --plus` and a sign-in.
- Docs: `https://motion.dev/docs/ai-kit`, `https://motion.dev/docs/ai-kit-install`.

Installing it changes the user's agent setup (a new skill and an MCP server), so ask first. Signing in to Motion+ is the user's to do.

## WebGL and WebGPU: what to use for what

| Design use | Technique | Reach for |
|---|---|---|
| 3D product or hero scene | Load a GLB, light it with an environment map, gentle idle motion | three.js; React Three Fiber with drei (`useGLTF`, `Environment`, `Float`, `PresentationControls`, `ContactShadows`) |
| Shader backgrounds, animated gradients | A full-screen quad with a fragment shader | OGL (small) or a plain WebGL canvas; ready-made ones on React Bits and 21st.dev; vgpu for WebGPU |
| Image hover distortion, WebGL image transitions | Images as textured planes, displacement in the shader | three.js or OGL; Codrops has many worked tutorials |
| Particles, flow fields | Instanced points; GPGPU for large counts | three.js `Points`, drei `Instances`, FBO simulation |
| Glass, refraction inside a scene | Transmission materials | drei `MeshTransmissionMaterial` |
| Bloom, depth of field, film grain | Post-processing passes | `postprocessing`, `@react-three/postprocessing` |
| Scroll-synced 3D | Camera or object driven by scroll progress | drei `ScrollControls`, or GSAP `ScrollTrigger` scrubbing the camera |
| Crisp text in a scene | SDF text | `troika-three-text`, drei `Text` |
| Real-time fluid, smoke, cursor trails | Fluid simulation in shaders | Dedicated fluid libraries or shader demos; budget carefully |
| Designer-built 3D without code | Export from a visual tool | Spline, Rive (for 2D interactive vector animation) |

**WebGPU.** three.js has a `WebGPURenderer` and a node-based shading language (TSL). WebGPU is available in Chrome and Edge, and in Safari from version 26; the three.js renderer falls back to WebGL 2 where WebGPU is missing. Community opinion on production-readiness still varies, so pin the three.js version and test the fallback. Manual: `https://threejs.org/manual/en/webgpurenderer`.

**Practices**

- Cap the pixel ratio: `dpr={[1, 2]}` in React Three Fiber, or `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`. Rendering at 3x burns battery for no visible gain.
- Render only when something changes: `frameloop="demand"` in R3F for mostly static scenes. Pause the loop when the canvas is off-screen or the tab is hidden.
- Use instancing for repeated objects, merge static geometry, and keep draw calls low.
- Compress textures (KTX2 / Basis) and geometry (Meshopt or Draco); see the next section.
- Dispose of geometries, materials and textures when a scene unmounts.
- Lazy-load the 3D bundle after the main content has painted, behind a poster image with reserved dimensions.
- Always have a fallback: a static image or video when WebGL is unavailable, the device is weak, or reduced motion is set. drei's `PerformanceMonitor` and `AdaptiveDpr` can step quality down at runtime.
- Keep real text in the DOM, layered over the canvas, so it stays selectable, accessible and crawlable.

## 3D models: Blender to the browser

**Getting a model**

| Route | How | Notes |
|---|---|---|
| Model it in Blender, driven by the agent | Blender MCP (`github.com/ahujasid/blender-mcp`) | Install `uv` with its official installer, add the server (`claude mcp add blender uvx mcp-for-blender`; older guides say `blender-mcp`, which still works), install the add-on with `uvx mcp-for-blender install-addon` and enable it in Blender's preferences. Blender must be running with the add-on started before the agent connects. It can build and edit scenes, take viewport screenshots so the agent sees its work, pull Sketchfab models, and generate with Hunyuan3D. Setting this up changes the user's machine, so ask first |
| Generate with AI | Meshy, Tripo, Hunyuan3D (open source, can run locally), Rodin | Good for props and first drafts. Topology is usually messy, so run the optimise step below. Free tiers and commercial terms change often; check each vendor's page |
| Use a ready-made asset | Sketchfab, HorizonX, Craftwork 3D | Check the licence |
| Design visually | Spline | Exports a scene or embeds its runtime |

**Export from Blender**: File > Export > glTF 2.0, format GLB (single binary file). Apply transforms and modifiers, export only what is needed, and bake procedural materials to textures, since glTF carries PBR textures, not Blender node graphs.

**Optimise for the web** with glTF-Transform (`npm i -g @gltf-transform/cli`):

```
gltf-transform optimize input.glb output.glb --texture-compress webp
gltf-transform meshopt input.glb output.glb --level medium
gltf-transform resize input.glb output.glb --width 1024 --height 1024
```

`optimize` runs a sensible pipeline (dedupe, prune, simplify, compress); run `gltf-transform optimize --help` for the current flags, including geometry compression choice. Aim for a hero model in the low single-digit megabytes or less, and textures no larger than they appear on screen.

**Use it in React**: `npx gltfjsx model.glb --transform --types` turns the model into a typed React Three Fiber component (and compresses it). Load with drei's `useGLTF`, and call `useGLTF.preload(url)` for models needed immediately. In plain three.js use `GLTFLoader`, with the Draco, Meshopt or KTX2 decoders wired up to match the compression used.

## Optimistic UI and perceived speed

Optimistic UI means acting as though the user's action already succeeded: update the screen at once, send the request in the background, and reconcile when the server answers. It is the difference between an interface that feels instant and one that feels like a form.

**When to be optimistic**

- The action almost always succeeds (like, save, reorder, toggle, add to list, send message).
- It can be undone or rolled back without harm.

**When not to**

- Payments, deletions that cannot be undone, anything with legal or security weight, or actions whose result the server decides (stock, pricing, permissions). There, show honest progress.

**How**

- React: `useOptimistic(state, updateFn)` returns an optimistic value and a function to apply an update while an async action is pending; when the action settles, React shows the real state again, so a failed request rolls back on its own. Docs: `https://react.dev/reference/react/useOptimistic`.
- TanStack Query: two documented approaches. Via the UI, render the mutation's `variables` while it is pending. Via the cache, in `onMutate` cancel outgoing queries, snapshot the old data and write the new data with `setQueryData`; roll back to the snapshot in `onError`; invalidate in `onSettled`. Docs: `https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates`.
- Always design the failure: put the item back, say what happened in plain words, and offer a retry. An optimistic update with no failure path is a lie waiting to be caught.
- Give pending items a subtle marker (slightly dimmed, a small spinner) so the state is honest without being slow.

**Other ways to feel fast**

- Respond to every input within about 100 ms, even if only with a pressed state.
- Skeletons shaped like the real content, not spinners, for anything over a few hundred milliseconds.
- Prefetch on hover or when a link scrolls into view; frameworks do this for their own links.
- View Transitions to connect one state to the next, so a navigation reads as continuous. Same-document transitions are Baseline newly available; cross-document (`@view-transition`) support is still partial in Firefox, and it degrades to a normal navigation.
- Streaming and progressive rendering: show the shell and the first content immediately, fill in the rest.

## Performance budget

Showpiece design has to stay inside these, measured on a mid-range phone, not a development laptop.

| Metric | Good |
|---|---|
| LCP - largest contentful paint | 2.5 s or less |
| INP - interaction to next paint | 200 ms or less |
| CLS - cumulative layout shift | 0.1 or less |
| Animation frame rate | 60 fps; never below 30 on scroll |

**How to stay inside it**

- The hero's main content (headline, key image) must not wait for JavaScript, a 3D scene or a web font.
- Load heavy things late and on demand: dynamic `import()` for animation libraries used below the fold, 3D and shaders after first paint, video with `preload="none"` and a poster.
- Images: AVIF or WebP, `srcset` and `sizes`, explicit dimensions, `loading="lazy"` below the fold, `fetchpriority="high"` on the LCP image.
- Fonts: preload one or two, `font-display: swap`, subset, prefer a variable font over many static files.
- `content-visibility: auto` on long off-screen sections.
- Animate only `transform`, `opacity` and (sparingly) `filter`. Add `will-change` just before an animation and remove it after; leaving it on everything wastes memory.
- Count the expensive things: backdrop blurs, large box-shadows, blend modes, canvases, videos. Each is fine; five on one screen is not.
- Watch the bundle. One animation library, tree-shaken imports, no whole-library imports for a single effect.
- Measure with Lighthouse and the browser's Performance panel with CPU throttling on. Report numbers, not impressions.

## Modern CSS worth using

Platform features that replace JavaScript or hacks. Check Baseline status on MDN before using one without a fallback.

| Feature | Good for |
|---|---|
| Container queries and container units | Components that adapt to their own space, not the viewport |
| `:has()` | Styling a parent from its children or state, without script |
| Nesting | Readable component styles without a preprocessor |
| `oklch()`, `color-mix()`, relative colour syntax | Perceptually even palettes, tints and shades derived from one token |
| `light-dark()` | Light and dark values in one declaration |
| `text-wrap: balance` and `pretty` | Even headline lines, no orphans in paragraphs |
| `clamp()` with viewport or container units | Fluid type and spacing without breakpoints |
| Subgrid | Aligning nested content to a parent grid (card rows that line up) |
| `@starting-style`, `transition-behavior: allow-discrete` | Enter and exit transitions on elements going to and from `display: none` |
| Popover API, `<dialog>` | Menus, tooltips and modals with correct top-layer and focus behaviour |
| Anchor positioning | Tooltips and menus tethered to their trigger without a positioning library |
| `@property` | Animating custom properties (gradient angles, colour stops) |
| `linear()` easing | Spring and bounce curves in plain CSS |
| Scroll-driven animations | Scroll-linked effects off the main thread |
| View Transitions | Animated state and page changes |
| Variable fonts | Weight and width as animatable axes; fewer font files |

## Good practices

**Motion**

- Every animation needs a reason: show where something came from, confirm an action, direct attention, or express the brand. Decoration alone gets old on the third visit.
- UI motion is quick: roughly 150-300 ms. Entering eases out, leaving eases in, and leaving is faster than entering.
- One focal animation at a time. Stagger related items by a few tens of milliseconds instead of moving everything at once.
- Honour `prefers-reduced-motion` everywhere: replace movement with a fade or nothing.

**Type and layout**

- A real type scale with fluid sizes; body text at a comfortable size with lines around 60-75 characters.
- Two typefaces at most, chosen on purpose. Avoid the default system-plus-Inter look unless it is the brand.
- A spacing scale, used consistently. Generous, uneven spacing (tight within groups, wide between them) does more than any effect.
- Design with real content and real edge cases: the long name, the empty list, the error.

**States and accessibility**

- Every interactive element has hover, focus-visible, active, disabled and loading states. Every view has empty and error states.
- Visible focus rings, keyboard access to everything, hit targets of at least 24 px (44 px on touch).
- Contrast meets WCAG AA; colour is never the only signal.
- Semantic HTML first. A `div` with a click handler is a bug.

**Craft**

- Tokens for colour, type, spacing, radius, shadow and motion, so light and dark themes and later redesigns are cheap.
- Shadows in layers with a tint of the background hue, not one grey blur.
- Icons from one family at one stroke weight.
- Restraint: one showpiece moment per page lands harder than six.

## Current trends

What recurring 2026 roundups name, as of December 2026. Trends are opinion and date quickly: before leaning on one, check awwwards' recent winners to see what is actually shipping. A trend is a reason to consider something, never a reason to use it against the brief.

**In use**

- **Liquid glass.** Apple's Liquid Glass (shipped across iOS 26 and macOS Tahoe 26) gave glassmorphism a second wind. Used as an accent on floating surfaces, not as a full-page treatment.
- **Bento grids.** Now a default for feature sections. Plan the mobile stacking from the start.
- **Kinetic and oversized typography.** Type as the hero. Sources advise keeping it to heroes and key messages, not body copy or navigation, and respecting reduced motion.
- **Scroll storytelling.** Scrollytelling is established; done with scrubbed, pinned sections.
- **Craft against AI sameness.** The common thread across roundups: "clean and competent" now reads as generic, so sites lean into visible human choices: distinctive type, illustration, texture, hard-shadow cards, imperfect details.
- **Performance, accessibility and machine readability as design concerns**, not afterthoughts. This is where `findability.md` comes in.

**Fading or overused**

- Scroll-jacking (taking over the scrollbar).
- Generic gradient-and-rounded-card SaaS layouts with no point of view.
- Motion with no reduced-motion handling.

Sources: Webflow, "8 web design trends to watch in 2026" (`https://webflow.com/blog/web-design-trends-2026`); DesignRush, "17 Web Design Trends for 2026" (`https://www.designrush.com/agency/website-design-development/trends/web-design-trends`); Bubble, "Web Design Trends 2026: What's In, What's Out" (`https://bubble.io/blog/web-design-trends/`); Line25, "Web Design Trends 2026" (`https://line25.com/articles/web-design-trends-2026/`). Several are vendor or agency blogs, so weigh them as opinion.
