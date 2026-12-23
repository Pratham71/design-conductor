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
- [Intros, sound and showpiece effects](#intros-sound-and-showpiece-effects)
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

**Long jumps on scroll-driven scenes**

When a camera or a scene eases toward the scroll position, scrolling by hand feels fine and a jump does not: a nav link, a progress-rail stop or an anchor that crosses many sections makes the camera replay the whole journey, and on one build that took over 8 seconds with smeared frames on the way.

- Treat a jump as a cut, not a flight. For anything further than about two sections, fade the scene out, move the camera to the target, and fade back in, all inside roughly 1.2 seconds.
- Cap how far the scene may lag behind the scrollbar (about one viewport). Past that, snap. The scrollbar and the picture should never disagree for long.
- Under `prefers-reduced-motion`, every jump is an instant cut.
- After the jump, move keyboard focus to the target section's heading, and update the URL hash so the place can be linked and reloaded.
- Test it: click the furthest stop from the top, then the first stop from the bottom, and time both.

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

## Intros, sound and showpiece effects

These three make a page memorable, and each has a failure the builder never sees: the builder has already dismissed the intro, the agent cannot hear the sound, and the effect was only ever run on a fast machine. All three are opt-in. Ask in intake; do not add them because they would be fun.

### Intro sequence

An intro earns its place when it sets up the concept (the mark that becomes the header logo, the mess that resolves into order). When it is only a logo and a wait, leave it out.

- **Under 3 seconds, and skippable from the first frame.** A visible Skip button that takes focus, plus Escape. A click or a scroll should also end it. The limit is there because on most pages the visitor came to do something, and the intro stands between them and it.
- **Longer only when the journey is the product.** A story, a showcase or an interactive piece that people open in order to watch can run an intro of up to about 12 seconds, when the user asked for one in intake and all of these hold: it starts from a gate the visitor clicks (which is also the click that lets sound start, so offer "with sound" and "in silence" there), Skip is visible and focused from the first frame, every beat shows something new, and a Replay control exists afterwards. A landing page, a product page or anything with a form keeps the 3-second limit however cinematic it is.
- **The page is already there underneath.** Render the real page normally and lay the intro over it. Do not hide content until the intro ends: that delays the largest paint, and crawlers and AI readers see an empty page. Mark the page `inert` during the intro and remove the attribute, and the overlay, when it ends.
- **Once per session.** Store a flag in `sessionStorage` and skip the intro on later loads. Skip it too when the visitor arrives at an anchor or a deep link: they came for something specific.
- **Never under reduced motion.** With `prefers-reduced-motion: reduce`, show the page at once.
- **Hand off, do not cut.** The best intros end by moving one element into its place on the page (a shared element, a View Transition). Keep that element above anything still fading out.
- **Test it as a first-time visitor.** Clear the flag and reload. Then test the skip, a reload (no replay) and reduced motion.

### Sound

Browsers block audio until the visitor interacts with the page, so sound cannot start on load. Treat that as the design rule, not an obstacle.

- **Off until asked.** Silent by default, with a visible toggle (a real button with `aria-pressed` and a label). Remember the choice in `localStorage`.
- **Generated in code, or licensed.** Short tones from the Web Audio API need no downloads and no licence. If files are used, name the licence in the handoff and load them only after the visitor turns sound on. A film score or a released song is not licensed just because it is easy to find and credited on the page; use a royalty-free or commissioned track in the same mood, or mark the build "private use only".
- **Short and quiet.** 30 to 150 ms, low gain, with a fade-out so there is no click at the end. Nothing loops and nothing plays on hover or scroll.
- **Music is the exception, and it is heavy.** A soundtrack only belongs on a page where the journey is the product. Use one track for the whole page, or a few long ones, instead of a file per section; encode at 96 to 128 kbps (AAC or Opus); fetch nothing until sound is on; and crossfade instead of cutting. One build shipped 36 audio files, 18 MB in all, and audio alone was heavier than most whole sites.
- **Tied to real actions.** A press, a toggle, a success, the one demo moment. Three or four distinct sounds for a whole page is plenty.
- **Never the only signal.** Every sound doubles something already shown on screen and announced to assistive tech.
- **The agent cannot hear it.** Check what can be checked (the audio context is running after a click, the mute toggle stops calls, gain values are low), then say plainly that it was not listened to and ask the user to try it once.

A tone that follows those rules, called only from a click or key handler:

```js
let ctx;
export function tone(freq = 660, ms = 90, peak = 0.06) {
  if (isMuted()) return;                       // the stored toggle
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") ctx.resume(); // allowed inside a user gesture
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(peak, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + ms / 1000);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + ms / 1000);
}
```

### Showpiece effects

One per page, placed where the concept peaks (usually the hero or the demo moment). Everything else is supporting motion. Two showpieces compete; none is a choice worth making on purpose.

| Effect | Good for | Cost | Notes |
|---|---|---|---|
| Kinetic type | A message that is the design | Lowest | CSS or a text-splitting plugin; keep the real text in the DOM |
| Dither, halftone, grain field | Print, pixel and tactile looks | Low | 2D canvas or a small shader; cheap enough for phones |
| Shader gradient or flow | Atmosphere behind content | Medium | One full-screen fragment shader; cap the pixel ratio |
| Particles | Data, energy, a crowd | Medium to high | Instanced points; set a count budget and lower it on phones |
| Scroll-pinned sequence | A story told in steps | Low on GPU, high on risk | Pinning that fights the scrollbar annoys; keep it short and escapable |
| 3D model or scene | A product, an object worth turning | Highest | See the two sections above; always behind a poster |

- **It means something.** The effect shows the concept (messy becoming tidy, signal out of noise). If it could sit on any other site unchanged, it is decoration.
- **Mount on approach.** Load it with a dynamic `import()` when it is within about 400px of the viewport, not in the first script. On one real build this took the phone Lighthouse score from 49 to 98.
- **A still fallback is the default state.** A poster, a CSS gradient or the first frame is what the server HTML, reduced motion, weak devices and failed loads all show. The effect replaces it when it is ready.
- **Pause when unseen.** Stop the loop off-screen and when the tab is hidden.
- **Stay inside the budget.** Check it on the phone profile with CPU throttling, per "Performance budget" below.

### Delight and success states

- **One unexpected moment.** Something small that responds to what the visitor was already doing, found rather than announced, over in under a second, and never in the way.
- **Success is a state, not a toast.** After a submit: the message appears in a live region, keyboard focus moves to it, motion and (if on) sound land together, and it says what happens next in plain words.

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
| Weight of the first view (before any scroll or click) | 2 MB or less; 5 MB with a showpiece effect |
| Weight of one full pass to the bottom | 10 MB or less |

The weight rows are this skill's working limits, not a web standard. A page where the journey is the product (a 3D story, a long scroll film) can go over the full-pass limit, but then the number is printed in the finish checks with the largest files named, and phones get lighter assets.

**Measuring weight.** On a fresh load with the cache off, scroll to the bottom, then run this in the console. It misses the HTML document itself and reports 0 for files served from cache or from another site that does not share timings, so a suspiciously small total means the load was not fresh. The browser keeps only the first 250 entries; for a page that makes more requests than that, read the total from the footer of the Network panel instead.

```js
const r = performance.getEntriesByType("resource");
const mb = (n) => (n / 1048576).toFixed(1);
console.log(mb(r.reduce((s, e) => s + e.transferSize, 0)), "MB,", r.length, "requests");
console.table([...r].sort((a, b) => b.transferSize - a.transferSize).slice(0, 5)
  .map((e) => ({ file: e.name.split("/").pop(), MB: mb(e.transferSize) })));
```

**How to stay inside it**

- The hero's main content (headline, key image) must not wait for JavaScript, a 3D scene or a web font.
- Load heavy things late and on demand: dynamic `import()` for animation libraries used below the fold, 3D and shaders after first paint, video with `preload="none"` and a poster.
- Images: AVIF or WebP, `srcset` and `sizes`, explicit dimensions, `loading="lazy"` below the fold, `fetchpriority="high"` on the LCP image.
- Fonts: preload one or two, `font-display: swap`, subset, prefer a variable font over many static files.
- `content-visibility: auto` on long off-screen sections.
- Animate only `transform`, `opacity` and (sparingly) `filter`. Add `will-change` just before an animation and remove it after; leaving it on everything wastes memory.
- Count the expensive things: backdrop blurs, large box-shadows, blend modes, canvases, videos. Each is fine; five on one screen is not.
- Watch the bundle. One animation library, tree-shaken imports, no whole-library imports for a single effect.
- Size textures for the device. A phone gets 1k or 2k maps and a desktop gets 4k only where the camera comes close; use KTX2 or WebP instead of PNG, and serve the small set when `navigator.connection?.saveData` is on. One build sent every visitor 26 MB of planet textures.
- Cap the canvas resolution: `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`, and lower on phones. Rendering above what the screen can show costs frames and battery for nothing visible.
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
