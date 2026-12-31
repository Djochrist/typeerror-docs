import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
export default defineConfig({
  site: 'https://djochrist.github.io',
  base: '/typeerror-docs',
  integrations: [starlight({
    title: 'TypeError',
    description: 'TypeError — Jeu de dactylographie et anglais informatique / Typing game and technical English',
    defaultLocale: 'root',
    locales: { root: { label: 'Français', lang: 'fr' }, en: { label: 'English', lang: 'en' } },
    customCss: ['@fontsource-variable/figtree', './src/styles/typeerror.css'],
    favicon: '/typeerror.svg',
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Djochrist/typeerror-docs' }],
    sidebar: [
      { label: 'Démarrage', translations: { en: 'Getting started' }, items: ['downloads', 'installation'] },
      { label: 'Dactylographie', translations: { en: 'Typing' }, items: ['gameplay', 'levels'] },
      { label: 'Anglais informatique', translations: { en: 'Technical English' }, items: ['english'] },
      { label: 'Ton expérience', translations: { en: 'Your experience' }, items: ['progress', 'settings'] },
      { label: 'Informations', translations: { en: 'Information' }, items: ['faq', 'license', 'support'] },
    ],
  })],
});
