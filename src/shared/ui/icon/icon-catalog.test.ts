import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  ICON_CATALOG,
  ICON_CATALOG_CATEGORIES,
  ICON_CATALOG_COUNT,
  getIconCatalogEntry,
  getIconCatalogEntriesByCategory
} from './icon-catalog';

const here = path.dirname(fileURLToPath(import.meta.url));

// Ceilings from docs/backlog/icons-and-tokens-plan.md (per primary category). Lower bounds are intentionally
// not enforced: icons are added only with a documented use case, so a category may stay below its range.
const CATEGORY_CEILINGS: Record<string, number> = {
  actions: 18,
  navigation: 18,
  status: 14,
  data: 16,
  communication: 10,
  system: 14
};
const FORMS_AND_FILES_CEILING = 14;

const MIRRORED_IN_RTL = [
  'IconArrowLeft',
  'IconArrowRight',
  'IconArrowUpRight',
  'IconChevronLeft',
  'IconChevronRight',
  'IconExternalLink',
  'IconMoveLeft',
  'IconMoveRight',
  'IconRedo2',
  'IconUndo2'
];

describe('icon catalog (server-readable metadata)', () => {
  it('lists every curated icon exactly once with a primary category', () => {
    const names = ICON_CATALOG.map((entry) => entry.name);

    expect(ICON_CATALOG_COUNT).toBe(85);
    expect(names).toHaveLength(ICON_CATALOG_COUNT);
    expect(new Set(names).size).toBe(names.length);
    for (const entry of ICON_CATALOG) {
      expect(ICON_CATALOG_CATEGORIES).toContain(entry.category);
      expect(entry.name).toMatch(/^Icon[A-Z][A-Za-z0-9]*$/);
    }
  });

  it('keeps the published category order and appends the new ones', () => {
    expect(ICON_CATALOG_CATEGORIES).toEqual([
      'actions',
      'navigation',
      'status',
      'data',
      'system',
      'forms',
      'files',
      'communication'
    ]);
  });

  it('respects the per-category ceilings of the plan', () => {
    const count = (category: string) => getIconCatalogEntriesByCategory(category as never).length;

    for (const [category, ceiling] of Object.entries(CATEGORY_CEILINGS)) {
      expect(count(category), `${category} exceeds its ceiling`).toBeLessThanOrEqual(ceiling);
    }
    expect(count('forms') + count('files')).toBeLessThanOrEqual(FORMS_AND_FILES_CEILING);
  });

  it('marks exactly the direction-of-flow icons as mirrored in RTL', () => {
    const mirrored = ICON_CATALOG.filter((entry) => entry.mirrorInRtl).map((entry) => entry.name);

    expect([...mirrored].sort()).toEqual(MIRRORED_IN_RTL);
  });

  it('looks entries up by name', () => {
    expect(getIconCatalogEntry('IconChevronRight')).toEqual({
      name: 'IconChevronRight',
      category: 'navigation',
      mirrorInRtl: true
    });
    expect(getIconCatalogEntry('IconDoesNotExist')).toBeUndefined();
  });

  it('is plain data: no imports and no client directive, so Server Components can read it', () => {
    const source = fs.readFileSync(path.join(here, 'icon-catalog.ts'), 'utf8');

    expect(source).not.toMatch(/^\s*import\s/m);
    expect(source).not.toMatch(/['"]use client['"]/);
  });
});
