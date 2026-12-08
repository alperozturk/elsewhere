// @ts-check
import { defineConfig } from 'astro/config';

// Static output: `npm run build` writes plain HTML/CSS/images to ./dist
export default defineConfig({
  // Set this to the live domain before deploying (used for canonical + social tags)
  site: 'https://example.com',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
