import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
const counter = process.env.GOATCOUNTER_CODE?.trim() || 'typeerror';
if (counter && !/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/.test(counter)) throw new Error('Invalid GOATCOUNTER_CODE');
export default defineConfig({
  site: 'https://djochrist.github.io',
  base: '/typeerror-docs',
  integrations: [starlight({
    title: 'TypeError',
    head: counter ? [{ tag: 'script', attrs: {
      defer: true, src: '/typeerror-docs/stats.js', 'data-site': counter
    }}] : [],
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
      { label: 'Informations', translations: { en: 'Information' }, items: ['faq', 'license', 'privacy', 'support'] },
    ],
  })],
});
