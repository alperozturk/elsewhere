// @ts-check
import { defineConfig } from 'astro/config';

// Static output: `npm run build` writes plain HTML/CSS/images to ./dist
export default defineConfig({
  // Live URL on GitHub Pages (used for canonical + social tags).
  // With a custom domain, change `site` to that domain and remove `base`.
  site: 'https://alperozturk.github.io',
  base: '/elsewhere/',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
