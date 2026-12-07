// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bickhofe.de',
  // Alte WordPress-URLs enden mit Slash (z. B. /ninja-warrior-vr/) – so bleiben sie gleich.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  // Bilder in Markdown automatisch responsiv (srcset) ausgeben
  image: { layout: 'constrained' },
});
