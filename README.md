# Bilpleie Demo Workflow

This project supports multiple bilpleie demo pages with route-based business selection.

Current examples:

- `/bilpleie/ibsen-bilpleie`
- `/bilpleie/jb-bilpleie`

## Files That Control New Demo Pages

- [src/App.jsx](/Users/jorgenberg/jb-bilpleie-design/src/App.jsx)
  Reads `window.location.pathname` and renders the matching business page.
- [src/data/businesses/index.js](/Users/jorgenberg/jb-bilpleie-design/src/data/businesses/index.js)
  Registers all demo businesses and matches `slug`/`path`/`aliases`.
- [src/components/BusinessPage.jsx](/Users/jorgenberg/jb-bilpleie-design/src/components/BusinessPage.jsx)
  Shared visual layout for every demo page.
- [src/data/businesses/bilpleieImageDefaults.js](/Users/jorgenberg/jb-bilpleie-design/src/data/businesses/bilpleieImageDefaults.js)
  Shared fallback image config used by all bilpleie demos unless a business overrides specific images.
- [src/data/businesses/bilpleieTemplate.js](/Users/jorgenberg/jb-bilpleie-design/src/data/businesses/bilpleieTemplate.js)
  Copyable template for the next bilpleie demo page.

## How To Add The Next Bilpleie Demo

1. Copy `src/data/businesses/bilpleieTemplate.js` to a new file such as `src/data/businesses/acmeBilpleie.js`.
2. Update the new file:
   - `slug`
   - `path`
   - `aliases` if needed
   - `seo`
   - `navigation.brandPrefix`, `navigation.brandAccent`, optional `navigation.logo`
   - `business.name`, `business.city`, `business.website`
   - `contact`
   - `hero`
   - `trustBadges`
   - `servicesSection`
   - optional `pricingSection`
   - `whyChooseUsSection`
   - `gallerySection`
   - `reviewsSection`
   - `contactSection`
3. Keep any image fields optional unless that business needs custom images.
   - If you omit `hero.image`, `whyChooseUsSection.image`, or `gallerySection.items[*].image`, shared defaults from `/images/bilpleie/` are applied automatically.
   - If you want custom business images later, set those fields directly in the business file using Vite public paths like `'/images/bilpleie/custom-file.jpg'`.
4. Register the new business in `src/data/businesses/index.js`.
   - Import the new file.
   - Add it to the `businesses` array using `withBilpleieDefaultImages(newBusinessConfig)`.
5. Test locally:
   - Run `npm run dev`
   - Open `/bilpleie/<new-demo-slug>`
   - Confirm the page renders, the nav links work, and every image section has a valid image.
6. Run the production check:
   - `npm run build`

## Routing Notes

- The app is already set up for multiple demo pages.
- A demo page is active when its `path` or one of its `aliases` matches the current URL.
- Unknown routes fall back to the “Fant ikke demo” screen.
