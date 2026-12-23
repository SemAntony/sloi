import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/shared/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  staticDirs: ['./public'],
  features: { sidebarOnboardingChecklist: false },
  tags: {
    stable: {
      defaultFilterSelection: 'include'
    },
    experimental: {
      defaultFilterSelection: 'exclude'
    },
    wip: {
      defaultFilterSelection: 'exclude'
    }
  },
  framework: {
    name: '@storybook/react-vite',
    options: {}
  }
};

export default config;
