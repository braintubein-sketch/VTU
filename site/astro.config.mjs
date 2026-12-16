// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://braintube.site',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: { build: { assetsInlineLimit: 0 } }
});
