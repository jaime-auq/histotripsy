// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import basePath from './integrations/base-path.mjs';

// Where the site is published.
// Preview (now): GitHub Pages project site https://jaimeoc.github.io/histotripsy-web/
// Launch: switch to the client's domain. Set SITE to 'https://histotripsyenterprises.com',
// BASE to '/', and restore public/CNAME (see docs/DEPLOY.md).
// TODO(client): confirm the final domain.
const SITE = 'https://jaimeoc.github.io';
const BASE = '/histotripsy-web';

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
