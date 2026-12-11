// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://boda.estudioplavi.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
