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

## Internal Admin UI

- Internal route: `/admin`
- Alias route: `/demo-manager`
- Purpose: create bilpleie demos from structured form input, preview them with the shared `BusinessPage` component, and generate a ready-to-save business data module.
- Current limitation: the admin UI does not write files directly from the browser. It generates the business module for copy/download and shows the exact registration snippet for `src/data/businesses/index.js`.

## Screenshot Autofill Setup

The screenshot autofill flow uses a local Node API so `OPENAI_API_KEY` stays server-side.

### Environment

1. Copy `.env.example` to `.env` or export the variables in your shell.
2. Set:
   - `OPENAI_API_KEY=...`
3. Optional:
   - `OPENAI_AUTOFILL_MODEL=gpt-4.1-mini`
   - `ADMIN_API_PORT=8787`

Important:

- The `.env` file should live in the project root, next to `package.json`.
- The OpenAI call runs in the separate `npm run dev:api` Node process, not inside Vite.
- If you change `.env`, restart `npm run dev:api`. Restarting only Vite is not enough.

### Run Locally

Use two terminals:

1. Start the local admin API:
   - `npm run dev:api`
2. Start Vite:
   - `npm run dev`

Vite proxies `/api/*` requests to the local admin API during development.

### Screenshot Autofill Workflow

1. Open `/admin`.
2. Upload screenshots into one or more groups:
   - website screenshots
   - review screenshots
   - price screenshots
   - contact screenshots
3. Upload logo if needed.
   - The admin saves it automatically to `public/images/bilpleie/logos/`
   - The returned public path is written into the draft and generated business file
4. Click `Autofyll fra screenshots`.
5. Review the extracted data preview.
6. Click `Apply autofill` if the extraction looks correct.
7. Manually edit any fields as needed.
8. Preview the page.
9. Generate the business file output.

### Notes

- Autofill only uses visible information from the screenshots.
- Autofill does not silently save or publish anything.
- The admin UI keeps manual editing available before and after autofill.
- If the API key is missing or OpenAI returns an error, the admin UI shows the error instead of crashing.
