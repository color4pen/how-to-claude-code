// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://color4pen.github.io',
  base: '/how-to-claude-code',
  integrations: [mdx(), sitemap()],
});
