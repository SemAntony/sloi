import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

addons.setConfig({
  theme: create({
    base: isDark ? 'dark' : 'light',
    brandTitle: 'Sloi UI',
    brandImage: isDark ? './logo-dark.png' : './logo.png',
    brandUrl: 'https://github.com/SemAntony/sloi',
    brandTarget: '_blank'
  })
});
