# assets

Gets a page the images, illustrations, icons, 3D models and sound it needs, from sources that may be used. A page built on grey boxes and stock gradients stays generic however good the layout is.

```
/design-conductor assets a hero image and four feature illustrations
/design-conductor assets list            (what the page uses now, and where each came from)
/design-conductor assets a 3D model of a ring for the hero
```

## Steps

1. **List what the page needs**, from the concept: each asset, where it goes, its size and aspect ratio, and what it has to show. An asset list written from the layout ("image here") produces filler; one written from the concept produces something specific.
2. **Find each one, in this order:**
   1. **The user's own**: product shots, screenshots, brand photography, logo files. Ask for them first. Real product material beats anything found.
   2. **Made for the project**: generated with an image tool if the session has one, drawn in code (SVG, canvas, CSS), or modelled (see "3D models: Blender to the browser" in `references/techniques.md`).
   3. **Licensed sources** from `references/sites.md`: asset libraries and their free sections. Open the asset's own page and read its licence.
   4. **A clearly marked placeholder**, when nothing above works yet: a labelled box with the needed size and a comment saying what belongs there.
3. **Check the licence of everything not made for the project**: does it allow this use (commercial, modified, on the web), and does it need attribution? Anything unclear is reported, not used quietly.
4. **Prepare the files**: AVIF or WebP for photos, SVG for flat art, explicit width and height, `srcset` for large images, compressed and Draco or Meshopt for models, 96 to 128 kbps for audio. Nothing above the weight budget in `references/techniques.md`.
5. **Write alt text** that says what the image shows, or mark it decorative with an empty `alt`.
6. **Record each one** that was not made for the project: `node <skill-dir>/scripts/state.mjs add borrowed --stdin`, one line each: `<file> - <source> - <licence>`. The Borrowed line and the handoff are read from there.

## What it prints

```
Assets
- hero.avif (1600x900, 84 KB): product screenshot, supplied by you
- feature-1.svg to feature-4.svg: drawn for this project
- ring.glb (410 KB, Draco): made in Blender for this project
- testimonial photos: PLACEHOLDER, 3 needed at 96x96; ask the customers
Needs a decision: none
```

## Limits to respect

- No images, music, footage or characters from films, games, artists or other brands without a licence. Say so before building, and offer the licensed or original route.
- No invented people. A generated face presented as a real customer is a fake testimonial.
- No sign-ins or purchases. Paid packs are shown to the user to decide.
- Never present a placeholder as finished. It goes on the "Left out" line.
