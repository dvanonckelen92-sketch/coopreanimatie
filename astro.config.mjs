// @ts-check
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/** lastmod per pagina, uit de last-modified-meta die BaseLayout zet. */
/** @param {string} pad */
function paginaDatum(pad) {
  const bestand = join('dist', `${pad === '/' ? '/index' : pad}.html`);
  if (!existsSync(bestand)) return undefined;
  return readFileSync(bestand, 'utf8').match(/<meta name="last-modified" content="([^"]+)"/)?.[1];
}

export default defineConfig({
  // TE BEVESTIGEN: domein. Ook in src/config/site.ts en public/robots.txt.
  site: 'https://coopreanimatie.be',
  trailingSlash: 'never',
  compressHTML: false,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/bedankt'),
      serialize(item) {
        const pad = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        const datum = paginaDatum(pad);
        if (datum) item.lastmod = datum;
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  build: { format: 'file' },
});
