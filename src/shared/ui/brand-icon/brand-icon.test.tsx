import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { Icon } from '../icon/icon';
import { BRAND_CATALOG } from './brand-catalog';
import * as brands from './brand-icon';
import { BrandGitHub, BrandIcon, BrandSlack, BrandTikTok } from './brand-icon';

describe('BrandIcon', () => {
  it('is decorative by default, like Icon', () => {
    const { container } = render(<BrandIcon brand='BrandGitHub' />);

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('exposes an accessible name when it is informative', () => {
    render(<BrandIcon brand='BrandGitHub' decorative={false} label='GitHub profile' />);

    expect(screen.getByText('GitHub profile')).toBeInTheDocument();
  });

  it('renders monochrome with currentColor and no inline colour by default', () => {
    const { container } = render(<BrandIcon brand='BrandFacebook' />);
    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('fill', 'currentColor');
    expect(svg?.style.color).toBe('');
  });

  it('uses the official brand colour for the brand variant', () => {
    const { container } = render(<BrandIcon brand='BrandFacebook' variant='brand' />);

    expect(container.querySelector('svg')).toHaveStyle({ color: '#0866FF' });
  });

  it('lets an explicit style colour win over the brand colour', () => {
    const { container } = render(<BrandIcon brand='BrandFacebook' variant='brand' style={{ color: 'rgb(1, 2, 3)' }} />);

    expect(container.querySelector('svg')).toHaveStyle({ color: 'rgb(1, 2, 3)' });
  });

  it('keeps the four fixed colours of the Slack mark only in the brand variant', () => {
    const mono = render(<BrandIcon brand='BrandSlack' />);
    expect(Array.from(mono.container.querySelectorAll('path')).every((node) => !node.hasAttribute('fill'))).toBe(true);
    mono.unmount();

    const brand = render(<BrandIcon brand='BrandSlack' variant='brand' />);
    const fills = Array.from(brand.container.querySelectorAll('path')).map((node) => node.getAttribute('fill'));
    expect(new Set(fills)).toEqual(new Set(['#E3066A', '#00B3FF', '#41B658', '#FCC003']));
  });

  it('uses the Icon size scale', () => {
    const { container } = render(<BrandIcon brand='BrandGitHub' size='lg' />);

    expect(container.querySelector('svg')).toHaveAttribute('width', '24');
  });

  it('works as a glyph for the regular Icon component too', () => {
    const { container } = render(<Icon icon={BrandGitHub} size='sm' />);

    expect(container.querySelector('svg')).toHaveAttribute('width', '16');
  });

  it('exports a Brand* component for every catalog entry', () => {
    const exported = brands as Record<string, unknown>;

    for (const entry of BRAND_CATALOG) {
      expect(exported[entry.name], entry.name).toBeDefined();
    }
    expect(BrandSlack).toBeDefined();
    expect(BrandTikTok).toBeDefined();
  });

  it('has no detectable accessibility violations for an informative brand icon', async () => {
    const { container } = render(
      <a href='https://github.com/example'>
        <BrandIcon brand='BrandGitHub' decorative={false} label='GitHub' />
      </a>
    );

    const results = await axe(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results.violations).toHaveLength(0);
  });
});
