import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Sloi UI',
    brandImage: './logo.png',
    brandUrl: 'https://github.com/SemAntony/sloi',
    brandTarget: '_blank'
  })
});
