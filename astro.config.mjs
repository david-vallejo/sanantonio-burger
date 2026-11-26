// @ts-check
import { defineConfig } from 'astro/config';

// Local dev and the live domain serve from "/". The GitHub Pages preview
// sets BASE_PATH (e.g. /sanantonio-burger) in .github/workflows/deploy.yml;
// every link goes through src/lib/url.js, so it follows automatically.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
});
