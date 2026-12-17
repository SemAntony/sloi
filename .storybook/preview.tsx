import { useEffect } from 'react';
import type { Preview } from '@storybook/react';
import '@sloi/tokens/css/styles.css';
import '@sloi/tokens/css/base.css';

// Every accent and gray preset is loaded; the toolbar picks which one is set on <html> (data-accent / data-gray).
import.meta.glob('../packages/tokens/src/presets/*.css', { eager: true });

type Theme = 'light' | 'dark';

const ACCENTS = ['amber', 'blue', 'cyan', 'emerald', 'fuchsia', 'green', 'indigo', 'lime', 'orange', 'pink', 'purple', 'red', 'rose', 'sky', 'teal', 'violet', 'yellow'];
const GRAYS = ['gray', 'neutral', 'slate', 'stone', 'zinc'];
const DEFAULT_PRESET = 'default';

const THEMES: Theme[] = ['light', 'dark'];

const preview: Preview = {
  tags: ['autodocs', 'stable'],
  globalTypes: {
    theme: {
      description: 'Цветовая тема (data-theme на <html>)',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' }
        ]
      }
    },
    accent: {
      description: 'Акцентный пресет (data-accent на <html>)',
      toolbar: {
        title: 'Accent',
        icon: 'paintbrush',
        dynamicTitle: true,
        items: [{ value: DEFAULT_PRESET, title: 'Accent: default (blue)' }, ...ACCENTS.map((name) => ({ value: name, title: name }))]
      }
    },
    gray: {
      description: 'Нейтральный пресет (data-gray на <html>)',
      toolbar: {
        title: 'Gray',
        icon: 'contrast',
        dynamicTitle: true,
        items: [{ value: DEFAULT_PRESET, title: 'Gray: default' }, ...GRAYS.map((name) => ({ value: name, title: name }))]
      }
    }
  },
  initialGlobals: {
    theme: 'light',
    accent: DEFAULT_PRESET,
    gray: DEFAULT_PRESET
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    a11y: {
      test: 'error',
      config: {
        rules: [
          {
            // Button primary/danger: фон это градиент, axe не умеет считать контраст поверх него и в панели
            // пишет needs review ("background color could not be determined due to a background gradient").
            // Реальный контраст текста на всех цветах градиента, во всех темах, проверяет
            // src/test/token-contrast.test.ts (пары в packages/tokens/scripts/contrast-pairs.json).
            // Правило color-contrast остаётся включённым для всего остального.
            id: 'color-contrast',
            selector: ':not(button[class*="_variantPrimary_"]):not(button[class*="_variantDanger_"])'
          }
        ]
      }
    },
    // Фон канваса задаёт тема (data-theme + base.css). Переключатель Backgrounds выключен: он красит
    // канвас поверх темы через !important, и тёмные токены оказываются на светлом #F8F8F8 (ложные FAIL в a11y).
    backgrounds: { disable: true },
    layout: 'centered',
    options: {
      storySort: {
        method: 'alphabetical',
        order: ['Foundations', 'Primitives', 'UI', 'Patterns', '*']
      }
    }
  },
  decorators: [
    (Story, { globals, viewMode }) => {
      const theme: Theme = THEMES.includes(globals.theme as Theme) ? (globals.theme as Theme) : 'light';

      useEffect(() => {
        document.documentElement.dataset.theme = theme;
      }, [theme]);

      const accent = ACCENTS.includes(globals.accent as string) ? (globals.accent as string) : undefined;
      const gray = GRAYS.includes(globals.gray as string) ? (globals.gray as string) : undefined;

      useEffect(() => {
        const root = document.documentElement;
        if (accent) root.dataset.accent = accent;
        else delete root.dataset.accent;
        if (gray) root.dataset.gray = gray;
        else delete root.dataset.gray;
      }, [accent, gray]);

      // В docs-режиме превью лежит на светлом фоне Storybook, поэтому даём ему фон и цвет текста темы.
      if (viewMode === 'docs') {
        return (
          <div
            style={{
              padding: 16,
              borderRadius: 8,
              color: 'var(--sloi-text-primary)',
              background: 'var(--sloi-surface-canvas)'
            }}
          >
            <Story />
          </div>
        );
      }

      return <Story />;
    },
    (Story, { parameters }) => {
      const pageLayout = parameters.pageLayout as 'page' | 'page-mobile' | undefined;

      if (pageLayout === 'page') {
        return (
          <div style={{ width: '100%', maxWidth: 1080, margin: '0 auto', padding: 24 }}>
            <Story />
          </div>
        );
      }

      if (pageLayout === 'page-mobile') {
        return (
          <div style={{ width: 390, margin: '0 auto', padding: 16 }}>
            <Story />
          </div>
        );
      }

      return <Story />;
    }
  ]
};

export default preview;
