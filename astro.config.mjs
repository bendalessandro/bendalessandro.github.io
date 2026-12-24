// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://bendalessandro.com',
  // Downloaded at build time and served from this site.
  fonts: [
    { provider: fontProviders.google(), name: 'Schibsted Grotesk', cssVariable: '--font-schibsted', weights: ['400 900'], styles: ['normal', 'italic'], subsets: ['latin'] },
    // Only for the name on the home page.
    { provider: fontProviders.google(), name: 'Host Grotesk', cssVariable: '--font-host', weights: [700], styles: ['normal'], subsets: ['latin'] },
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
