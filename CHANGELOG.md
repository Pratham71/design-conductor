# Changelog

## 0.2.0 - 2026-12-23

Added

- 29 commands, each in `commands/`: quick, brief, concept, scout, mocks, palette, fit, showpiece, assets, copy, states, audit, refine, responsive, findability, compare, score, status, resume, record, profile, handoff, credits, deploy, setup, doctor, trends, refresh, add-site.
- Check scripts with no dependencies: `check-page.mjs` (weight, tap targets, overflow, reduced motion, focus, screenshots), `lighthouse.mjs`, `deps.mjs`, `score.mjs`, `doctor.mjs`.
- Saved state: a brief, run state, deliberate choices and scores in the project's `.design-conductor/`; preferences and a taste profile in `~/.design-conductor/`.
- Finish checks for phone layout, page weight, media licences and numbers that must agree; Lighthouse floors.
- A media rule: no film scores, released songs or film and game material without a licence.
- The Design plugin's seven skills, each with its place in the flow.
- `pack.mjs`, which builds one tree that installs as a skill or as a plugin.
- Catalog entries for GSAP, Motion, Anime.js, vgpu, getdesign.md, awwwards, HorizonX, Craftwork and Codrops re-read from the live sites.

Changed

- Personal preferences moved out of the skill into `~/.design-conductor/preferences.md`.
- Machine-specific markers removed; the doctor reports per machine.
- The `Skills loaded:` line and the `Concept:` block are gates: no project file is written before both are printed.
- The end summary always has all eight lines.
- Intros may run longer than three seconds on pages where the journey is the product.

## 0.1.0 - 2026-12-11

- First version: the ten-step flow, the skill inventory, the reference sites and component catalog, techniques, findability and credits.
