import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

addons.setConfig({
  theme: create({
    base: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    brandTitle: 'Sloi UI',
    brandImage: './logo.png',
    brandUrl: 'https://github.com/SemAntony/sloi',
    brandTarget: '_blank'
  })
});
