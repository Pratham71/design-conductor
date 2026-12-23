# showpiece

Plans and builds the one effect a page is remembered for: a shader, a 3D object, a particle field, a scroll sequence, kinetic type. One per page.

```
/design-conductor showpiece a hero where scattered notes drift into a tidy stack
/design-conductor showpiece something for the hero, your call
```

Read "Intros, sound and showpiece effects" and "Performance budget" in `references/techniques.md` before writing any code. Load the skill for the tool chosen (`gsap-*`, `animate-ui`, `motion-design`) and print `Skills loaded:`.

## Steps

1. **Tie it to the concept.** State in one sentence what the effect shows about the product (mess becoming order, signal out of noise). If it could sit on any other site unchanged, it is decoration; pick again.
2. **Choose the cheapest effect that carries the idea**, from the table in `references/techniques.md`. Say the cost and the main risk. Kinetic type and a 2D canvas work on every phone; a 3D scene does not.
3. **Build the still fallback first.** A poster, a CSS gradient or the first frame. It is what the server HTML, reduced motion, weak devices and failed loads all show, so it has to look finished on its own.
4. **Build the effect to replace the fallback when ready**:
   - Loaded with a dynamic `import()` as it nears the viewport, not in the first script.
   - Canvas resolution capped: `Math.min(devicePixelRatio, 2)`, lower on phones.
   - Loop paused off-screen and when the tab is hidden.
   - Nothing under `prefers-reduced-motion: reduce`; the fallback stays.
   - Real text stays in the DOM, above the canvas, readable without it.
5. **Measure, on the phone profile**: `node <skill-dir>/scripts/check-page.mjs <url>` for weight and reduced motion, `node <skill-dir>/scripts/lighthouse.mjs <url>` for the score, and the frame rate in the browser. Print the numbers.
6. **Tune or step down.** Under 30 fps on the phone profile, or over the weight budget: lower counts and resolution first, then drop to a cheaper effect. A smooth simple effect beats a stuttering clever one.

## What it prints

```
Showpiece: notes drifting into a stack (2D canvas, 140 sprites)
Shows: scattered thoughts becoming one tidy list
Fallback: static stack, CSS only
Cost: 38 KB script, loaded on approach; 60 fps desktop, 48 fps phone profile
Reduced motion: fallback only
```

## Limits to respect

- One showpiece. A second competes with the first; move it to another page or cut it.
- No effect that hides the content or the call to action behind it, even briefly.
- Custom cursors and scroll hijacking are widely disliked and hurt accessibility. Use them only when the user asked, and say what they cost.
