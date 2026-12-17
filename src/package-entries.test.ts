import { describe, expect, it } from 'vitest';

import * as root from './index';
import * as dataTableV2 from './data-table-v2';
import * as datePicker from './date-picker';
import * as iconCatalog from './icon-catalog';
import * as iconsBrands from './icons-brands';

// Корневые DatePicker/DataTableV2 (@deprecated) обязаны оставаться тем же компонентом,
// что и в подпутях: иначе импорт из разных мест даст два разных типа в React-дереве.
describe('package entries', () => {
  it('root DatePicker is the same component as the date-picker subpath', () => {
    expect(root.DatePicker).toBe(datePicker.DatePicker);
  });

  it('root DataTableV2 is the same component as the data-table-v2 subpath', () => {
    expect(root.DataTableV2).toBe(dataTableV2.DataTableV2);
  });

  // The catalog subpath is server-readable data. The root is a client module, so re-exporting the catalog there would
  // bring back the trap where a Server Component reads an empty value without any error (docs/adoption/server-components.md).
  it('icon-catalog subpath describes the same icons as the root ICON_LIBRARY', () => {
    const catalogNames = iconCatalog.ICON_CATALOG.map((entry) => entry.name).sort();
    const libraryNames = root.ICON_LIBRARY_FLAT.map((entry) => entry.name).sort();

    expect(catalogNames).toEqual(libraryNames);
    expect(iconCatalog.ICON_CATALOG_COUNT).toBe(root.ICON_LIBRARY_COUNT);
  });

  it('does not re-export the server-readable catalog from the client root', () => {
    expect('ICON_CATALOG' in root).toBe(false);
    expect('getIconCatalogEntry' in root).toBe(false);
  });

  // Brand marks are opt-in: they live in their own subpath so that consumers who never use them do not pay for
  // the glyph data, and the brand metadata is readable on the server through the icon-catalog subpath.
  it('icons/brands subpath exposes one component per catalogued brand', () => {
    const exported = iconsBrands as Record<string, unknown>;

    expect(iconCatalog.BRAND_CATALOG_COUNT).toBeGreaterThan(0);
    for (const entry of iconCatalog.BRAND_CATALOG) {
      expect(typeof exported[entry.name], entry.name).toBe('object');
    }
    expect(typeof iconsBrands.BrandIcon).toBe('object');
  });

  it('does not re-export brand marks or brand metadata from the client root', () => {
    const rootExports = root as Record<string, unknown>;

    expect('BrandIcon' in rootExports).toBe(false);
    expect('BrandGitHub' in rootExports).toBe(false);
    expect('BRAND_CATALOG' in rootExports).toBe(false);
  });
});
