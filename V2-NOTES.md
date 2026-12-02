# Portfolio V2 notes

- **Catalog:** My Blog App and Notes App were removed (their URLs redirect to `/work`) and Deen e Safar was added. Totals: 22 artworks and 4 web projects.
- **Banners:** `npm run banners` captures the live Pick & Wear and Deen e Safar sites into `assets/sources/` and composes the showcase banners in `public/mockups/`.
- **Motion system:** tokens live in `src/lib/motion.ts`. `src/components/animations/Motion.tsx` owns the single Lenis instance (desktop, fine pointer only) and the declarative `data-split`, `data-reveal`, `data-stagger`, `data-inview`, `data-parallax` and `.magnetic` behaviours. `RouteTransition.tsx` fades the page out and in between routes. Styles are in `src/styles/v2.css`.
- **Intro:** a CSS-only wordmark intro plays once per session (`uu-intro` in sessionStorage); later loads get a short wipe. Reduced motion and no-JS skip both.
- **Visual Archive:** artwork scattered down the page over a sticky decorative title, with per-item scroll drift on desktop; a plain vertical flow on touch, small screens and reduced motion. Positions come from the `scatter` table in `Portfolio.tsx`.
- **Filtering:** the homepage showcase keeps every card mounted and animates layout changes with GSAP Flip; `/work` uses `useFilterSwap`.
- **Images:** `npm run images` produces the responsive WebP portrait and sunflower files plus 640px artwork thumbnails. Source PNGs live in `assets/originals/`.
- **Checks:** `npm run build && npm run start`, then `npm run test:browser`.
