// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import basePath from './integrations/base-path.mjs';

// Where the site is published.
// Locally (npm run dev / build / preview) the site runs at the root: http://localhost:4321/
// The GitHub Pages workflow sets SITE_URL and BASE_PATH for the preview at
// https://jaimeoc.github.io/histotripsy-web/ (see .github/workflows/deploy.yml).
// Launch: point the workflow at the client's domain (SITE_URL = https://histotripsyenterprises.com,
// BASE_PATH = /) and restore public/CNAME (see docs/DEPLOY.md).
// TODO(client): confirm the final domain.
const SITE = process.env.SITE_URL || 'https://jaimeoc.github.io';
const BASE = process.env.BASE_PATH || '/';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  base: BASE,

  vite: {
    plugins: [tailwindcss()]
  },

  // basePath: prefixes root paths ("/images/...", "/about") with BASE after the build. No-op when BASE is "/".
  integrations: [react(), basePath()]
});
