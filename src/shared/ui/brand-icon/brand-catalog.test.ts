import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BRAND_CATALOG, BRAND_CATALOG_COUNT, getBrandCatalogEntry } from './brand-catalog';
import { BRAND_GLYPHS } from './brand-glyphs';

const here = path.dirname(fileURLToPath(import.meta.url));

// Plan ceiling for the whole brand set (docs/backlog/icons-and-tokens-plan.md): 30-45 icons.
const BRAND_CEILING = 45;

// Path data is rendered into the DOM, so generated data must only contain SVG path syntax.
const SAFE_PATH_DATA = /^[MmLlHhVvCcSsQqTtAaZz0-9eE+\-., ]+$/;

describe('brand catalog (generated, server-readable)', () => {
  it('lists each brand once, with a Brand* name, and stays under the plan ceiling', () => {
    const names = BRAND_CATALOG.map((entry) => entry.name);

    expect(BRAND_CATALOG_COUNT).toBe(names.length);
    expect(new Set(names).size).toBe(names.length);
    expect(names.length).toBeGreaterThan(0);
    expect(names.length).toBeLessThanOrEqual(BRAND_CEILING);
    for (const name of names) {
      expect(name).toMatch(/^Brand[A-Z][A-Za-z0-9]*$/);
    }
  });

  it('records source, official colour and brand guidelines for every brand', () => {
    for (const entry of BRAND_CATALOG) {
      expect(entry.title, entry.name).not.toBe('');
      expect(entry.color, entry.name).toMatch(/^#[0-9A-F]{6}$/);
      expect(entry.guidelines, entry.name).toMatch(/^https:\/\//);
      expect(entry.source, entry.name).toMatch(/^(simple-icons@\d+\.\d+\.\d+|official asset \(.+\))$/);
    }
  });

  it('marks TikTok as recolour-restricted and Slack as the only multicolour glyph', () => {
    expect(getBrandCatalogEntry('BrandTikTok')?.recolorRestricted).toBe(true);
    expect(BRAND_CATALOG.filter((entry) => entry.multicolor).map((entry) => entry.name)).toEqual(['BrandSlack']);
  });

  it('is plain data: no imports and no client directive, so Server Components can read it', () => {
    const source = fs.readFileSync(path.join(here, 'brand-catalog.ts'), 'utf8');

    expect(source).not.toMatch(/^\s*import\s/m);
    expect(source).not.toMatch(/['"]use client['"]/);
  });
});

describe('brand glyphs (generated)', () => {
  it('has exactly one glyph per catalog entry', () => {
    expect(Object.keys(BRAND_GLYPHS).sort()).toEqual(BRAND_CATALOG.map((entry) => entry.name).sort());
  });

  it('contains only safe SVG path syntax and a numeric viewBox', () => {
    for (const [name, glyph] of Object.entries(BRAND_GLYPHS)) {
      expect(glyph.viewBox, name).toMatch(/^0 0 \d+(\.\d+)? \d+(\.\d+)?$/);
      expect(glyph.paths.length, name).toBeGreaterThan(0);
      for (const entry of glyph.paths) {
        expect(entry.d, name).toMatch(SAFE_PATH_DATA);
      }
    }
  });

  it('gives fixed colours only to multicolour glyphs', () => {
    for (const entry of BRAND_CATALOG) {
      const glyph = BRAND_GLYPHS[entry.name];
      const fills = glyph.paths.map((glyphPath) => ('fill' in glyphPath ? glyphPath.fill : undefined));

      if (entry.multicolor) {
        for (const fill of fills) {
          expect(fill, entry.name).toMatch(/^#[0-9A-F]{6}$/);
        }
      } else {
        expect(fills.every((fill) => fill === undefined), entry.name).toBe(true);
      }
    }
  });
});
