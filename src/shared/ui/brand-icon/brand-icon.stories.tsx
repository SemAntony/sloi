import type { Meta, StoryObj } from '@storybook/react';
import styles from '../icon/icon.stories.module.scss';
import { BRAND_CATALOG } from './brand-catalog';
import { BrandIcon } from './brand-icon';

const meta = {
  title: 'Foundations/Brand icons',
  component: BrandIcon,
  tags: ['experimental'],
  args: {
    brand: 'BrandGitHub'
  },
  parameters: {
    docs: {
      description: {
        component:
          'Opt-in brand marks from `@sloi/ui-kit/icons/brands`. Brand marks are trademarks of their owners: read the linked guidelines before use and never imply endorsement. Policy: `docs/governance/brand-icons-policy.md`.'
      }
    }
  }
} satisfies Meta<typeof BrandIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Catalog: Story = {
  render: () => (
    <div className={styles.catalogLayout}>
      <p className={styles.catalogMeta}>Brand set: {BRAND_CATALOG.length} marks, drawn in the current text colour.</p>
      <div className={styles.catalogGrid}>
        {BRAND_CATALOG.map((entry) => (
          <div key={entry.name} className={styles.catalogItem}>
            <BrandIcon brand={entry.name} />
            <code>{entry.name}</code>
          </div>
        ))}
      </div>
    </div>
  )
};

/**
 * `variant="brand"` uses the official colour of each owner. Dark marks (X, GitHub) do not adapt to the dark theme:
 * place them on a light surface or use the default `mono` variant.
 */
export const BrandColors: Story = {
  render: () => (
    <div className={styles.catalogLayout}>
      <div className={styles.catalogGrid}>
        {BRAND_CATALOG.map((entry) => (
          <div key={entry.name} className={styles.catalogItem}>
            <BrandIcon brand={entry.name} variant='brand' />
            <code>{entry.name}</code>
          </div>
        ))}
      </div>
    </div>
  )
};

export const Sizes: Story = {
  render: () => (
    <div className={styles.row}>
      <BrandIcon brand='BrandGitHub' size='sm' />
      <BrandIcon brand='BrandGitHub' size='md' />
      <BrandIcon brand='BrandGitHub' size='lg' />
    </div>
  )
};

/** TikTok's guidelines forbid recolouring the mark: prefer `variant="brand"` for it. */
export const RecolorRestricted: Story = {
  render: () => (
    <div className={styles.layout}>
      <div className={styles.row}>
        <BrandIcon brand='BrandTikTok' variant='brand' />
        <span>`variant=&quot;brand&quot;` keeps the official colour (preferred for restricted marks).</span>
      </div>
      <div className={styles.row}>
        <BrandIcon brand='BrandTikTok' />
        <span>`mono` recolours the mark: check the guidelines before shipping this.</span>
      </div>
    </div>
  )
};

/** A mark that is the only content of a link needs an accessible name. */
export const UsageRules: Story = {
  render: () => (
    <div className={styles.layout}>
      <div className={styles.row}>
        <BrandIcon brand='BrandGitHub' />
        <span>Decorative mark next to its name (default): not announced by screen readers.</span>
      </div>
      <a className={styles.iconButton} href='https://github.com'>
        <BrandIcon brand='BrandGitHub' decorative={false} label='GitHub' />
      </a>
    </div>
  )
};
