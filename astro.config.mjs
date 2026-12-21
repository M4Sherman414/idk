// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://m4sherman414.github.io',
  base: '/idk',
  vite: {
    plugins: [tailwindcss()],
  },
});
