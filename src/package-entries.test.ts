import { describe, expect, it } from 'vitest';

import * as root from './index';
import * as dataTableV2 from './data-table-v2';
import * as datePicker from './date-picker';
import * as iconCatalog from './icon-catalog';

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
});
