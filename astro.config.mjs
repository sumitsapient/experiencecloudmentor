// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

const site = 'https://experiencecloudmentor.com';

/**
 * Map each blog and course URL to its last-changed date from frontmatter so the
 * sitemap tells search engines which pages were refreshed (modifiedDate wins over publishDate).
 */
function contentLastModified() {
  const dates = new Map();
  for (const [dir, prefix] of [['blog', '/blog/'], ['courses', '/courses/']]) {
    const base = new URL(`./src/content/${dir}/`, import.meta.url);
    for (const file of readdirSync(base).filter((name) => name.endsWith('.md'))) {
      const frontmatter = readFileSync(new URL(file, base), 'utf8').split(/^---$/m)[1] ?? '';
      const field = (name) => frontmatter.match(new RegExp(`^${name}:\\s*"?([0-9-]+)`, 'm'))?.[1];
      const slug = field('slug') ?? frontmatter.match(/^slug:\s*"?([^"\n]+)/m)?.[1] ?? file.replace(/\.md$/, '');
      const date = field('modifiedDate') ?? field('publishDate');
      if (date) dates.set(`${site}${prefix}${slug}/`, new Date(date).toISOString());
    }
  }
  return dates;
}

const lastModified = contentLastModified();

// https://astro.build/config
export default defineConfig({
  site,
  i18n: {
    defaultLocale: 'en',
    locales: [
      'en',
      'en-in',
      'en-us',
      'en-gb',
      'en-ca',
      'en-au',
      'en-sg',
      'en-ae',
      'en-nz',
      'en-za',
      'en-ie',
      'en-hk',
      'en-my',
      'en-ph',
      'en-ng',
      'en-de',
      'en-jp',
      'en-br',
      'en-fr',
      'en-pl',
      'en-es',
      'en-vn',
      'en-pk',
      'en-ar',
      'en-nl',
      'en-ch',
      'en-be',
      'en-at',
      'en-it',
      'en-pt',
      'en-se',
      'en-no',
      'en-dk',
      'en-fi',
      'en-cz',
      'en-hu',
      'en-ro',
      'en-gr',
      'en-sa',
      'en-qa',
      'en-kw',
      'en-il',
      'en-eg',
      'en-ke',
      'en-kr',
      'en-tw',
      'en-cn',
      'en-id',
      'en-th',
      'en-bd',
      'en-mx',
      'en-cl',
      'en-co',
    ],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      serialize(item) {
        const lastmod = lastModified.get(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
