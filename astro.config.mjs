import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
export default defineConfig({
  site: 'https://djochrist.github.io',
  base: '/typeerror-docs',
  integrations: [starlight({
    title: 'TypeError',
    description: 'TypeError — Documentation officielle / Official documentation',
    defaultLocale: 'root',
    locales: { root: { label: 'Français', lang: 'fr' }, en: { label: 'English', lang: 'en' } },
    customCss: ['@fontsource-variable/figtree', './src/styles/typeerror.css'],
    favicon: '/typeerror.svg',
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Djochrist/typeerror-docs' }],
    sidebar: [
      { label: 'Démarrage', translations: { en: 'Getting started' }, items: ['downloads', 'installation', 'gameplay'] },
      { label: 'Apprendre', translations: { en: 'Learning' }, items: ['english', 'progress'] },
      { label: 'Informations', translations: { en: 'Information' }, items: ['security', 'changelog', 'faq', 'license', 'support'] },
    ],
  })],
});
