import { defineConfig, fontProviders } from 'astro/config';

const funnel = (name, cssVariable, pkg) => ({
  name,
  cssVariable,
  provider: fontProviders.local(),
  fallbacks: ['system-ui', 'sans-serif'],
  options: {
    variants: [
      {
        src: [`@fontsource-variable/${pkg}/files/${pkg}-latin-wght-normal.woff2`],
        weight: '300 800',
        style: 'normal',
      },
    ],
  },
});

export default defineConfig({
  site: 'https://rezas44.github.io',
  fonts: [
    funnel('Funnel Display', '--font-display', 'funnel-display'),
    funnel('Funnel Sans', '--font-text', 'funnel-sans'),
  ],
});
