// @ts-check
import { readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const site = 'https://swamilalit.github.io';

/**
 * Writes /sitemap.xml from the pages the build actually produced, so a new page
 * can't be missing from it. Pages whose HTML says `noindex` (Base.astro's
 * `noindex` prop) are left out. lastmod is the Profile's `updated` date.
 * @returns {import('astro').AstroIntegration}
 */
function sitemap() {
  return {
    name: 'profile-sitemap',
    hooks: {
      'astro:build:done': async ({ pages, dir, logger }) => {
        const { updated } = JSON.parse(await readFile(new URL('./src/data/profile.json', import.meta.url), 'utf8'));
        const urls = [];
        for (const { pathname } of pages) {
          const file = new URL(pathname === '' ? 'index.html' : pathname.replace(/\/?$/, '/index.html'), dir);
          const html = await readFile(file, 'utf8').catch(() => readFile(new URL(pathname.replace(/\/$/, '') + '.html', dir), 'utf8'));
          if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
          urls.push(new URL(pathname, `${site}/`).href);
        }
        const body = urls
          .sort()
          .map((loc) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${updated}</lastmod>\n  </url>`)
          .join('\n');
        await writeFile(
          new URL('sitemap.xml', dir),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
        );
        logger.info(`sitemap.xml: ${urls.length} page(s)`);
      },
    },
  };
}

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
