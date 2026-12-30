// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.flowlifebmx.com',
  prefetch: true,
  redirects: { '/links.com': '/links' },
  integrations: [sitemap({ filter: (url) => !url.endsWith('/links.com/') })],
});
