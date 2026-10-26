# Portfolio redesign

The existing Next.js portfolio now uses the supplied Pratham reference as its visual direction: cream hero, oversized name, cutout portrait, sunflower layers, tilted skill cards, a parallax artwork archive, floating toolkit cards, a scrolling display heading, project filters, and orange contact section. Original projects, case-study routes, artwork and contact details are retained. Mobile layouts and reduced-motion support are included.

## Local preview

Run `npm install` then `npm run dev`. Open http://127.0.0.1:5175.

Primary implementation: `src/components/Portfolio.tsx` and `src/styles/portfolio.css`.

## Generated assets

Created with the built-in image generation tool, using the supplied portrait as the edit target. Originals are retained under the user's Codex generated-images folder; project copies are in `public/images/`.

### Portrait: `public/images/uzair-cutout.png`

Final prompt:

> Use case: background-extraction. Asset type: full-size portfolio hero portrait cutout. Edit the supplied photo: remove only the blue background to actual transparency, retaining the exact same young man's identity, face, hair, navy blazer, white shirt, expression and pose. Preserve photorealistic detail and fine hair edges. Extend framing only slightly so both shoulders are complete and the torso runs to the bottom edge. No shadow, no backdrop, no text, no added objects. Centered waist-up portrait with clean transparent space surrounding head and shoulders. Save the generated image for use in the local website.

### Sunflower: `public/images/sunflower.png`

Final prompt:

> Asset type: decorative sunflower cutout for a portfolio website. One single spectacular photorealistic sunflower head viewed straight on, with abundant golden yellow petals, rich brown detailed seed center, no stem, no leaves, no text. Flower fills a square frame with all petals fully visible and a little transparent margin. Crisp natural studio light, saturated sunny yellow, actual transparent background, isolated flower only.

Toolkit icons are local copies from the Devicon project (https://github.com/devicons/devicon), distributed under the MIT license; brand marks belong to their respective owners. No Pratham project artwork or portrait is included.

## Additional page references

`/work` now follows the supplied Projects screenshots with a giant pale title, floating folders, filter pills, and masonry artwork. `/about` follows the black opening and light-gray sticky portrait composition, with the user's own development journey instead of the reference author's education.

### About portrait: `public/images/uzair-about.png`

Generated using the built-in image tool from the supplied user portrait. Final prompt:

> Use case: identity-preserve, stylized portrait. Create a premium stylized 3D animated-film character portrait of the SAME young man in the reference photo, recognizable facial structure, dark side-parted wavy hair, brown eyes, light mustache, navy blazer and open white shirt. Waist-up composition, head slightly turned to his left looking up toward the right side of the image, calm confident expression. A lush arrangement of large photorealistic golden yellow sunflower heads surrounds his shoulders behind him, with one sunflower in lower left foreground. Warm light cream backdrop. Polished 3D rendering, soft studio lighting, beautiful detailed materials. Vertical 4:5 composition, torso fills lower frame, entire head comfortably inside image. No text, no logos. This is the user's About page portrait and must preserve his identity and outfit.

## October 26 completion
Imported 18 additional original design assets from Portfolio assets as optimized WebP files. Catalog totals: 22 artworks and 5 web projects. Added Pick & Wear, My Blog App, and Notes App using existing legacy project descriptions and links. Projects filters cover posters, branding/print, studio identity, web development, and all projects.
Sunflowers now rotate 540–720 degrees across the hero scroll distance with 0.65-second scrub and reverse with scrolling. Reduced-motion support remains enabled. Browser checks confirmed rapid rotation, the 27-item All Projects catalog, branding filter, artwork dialog/Escape, and 390px mobile layouts.

Final refinements: two opposing slow skill ribbons and an animated Practice circle on About; wheel multiplier 0.75 with 1.45-second smoothing; story watermark clipped to its section. Production build and visual checks passed.
