# Elsewhere — static landing page (Astro)

One-page marketing site for Elsewhere (synthetic Earth observation data), built with [Astro](https://astro.build) as a fully static site.

## Run it

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev       # local dev server at http://localhost:4321/elsewhere/
npm run build     # static output in ./dist
npm run preview   # serve ./dist locally
```

`dist/` is plain HTML, CSS, fonts and images. Upload it to any static host: Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, or a normal web server. A ready-built copy is included in this zip.

## Deploy

Every push to `main` builds and publishes the site to https://alperozturk.github.io/elsewhere/ via `.github/workflows/deploy.yml`. For a custom domain or another host, update `site` and `base` in `astro.config.mjs`.

## Edit the content

All copy lives in **`src/data/site.ts`**: hero text, sections, use cases, pilot timeline and FAQ. Components in `src/components/` only handle layout.

The contact email and pilot price are `site.email` and `site.pilotPrice` in the same file.

The hero "Book a meeting" button scrolls to the contact section; the contact button opens `mailto:`. Swap in a Calendly or Cal.com link there if you prefer.

## Structure

```
src/
  data/site.ts          all text and settings
  layouts/Base.astro    <head>, meta tags, fonts, global CSS
  pages/index.astro     page assembly
  components/           Hero, Problem, Generate, HowItWorks, UseCases, Pilot, Faq, Contact, Footer
  styles/global.css     colours, type, grid overlays, button
public/
  images/               photos in JPG + WebP at two sizes each, og-image.jpg
  favicon.svg
```

## Notes

- **Fonts are self-hosted** (Chakra Petch, Inter, IBM Plex Mono via Fontsource). No requests go to Google Fonts, which avoids the GDPR issue German courts have raised with remotely loaded Google Fonts.
- **No JavaScript is shipped.** The FAQ uses native `<details>` elements.
- **Images:** the aerial photos come from Pexels (file names: hujason, navid-semi, marcin-jozwiak, curtis-cheng). Check the Pexels licence before publishing; attribution is optional there but appreciated.
- To replace an image, export it as `name-<width>.jpg` and `name-<width>.webp` into `public/images/` and update the file name in `src/data/site.ts` (use cases) or the component CSS (hero, contact).
