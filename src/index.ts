'use client';

import '@sloi/tokens/css/styles.css';

import { DataTableV2 as DataTableV2Component } from './shared/ui/data-table-v2';
import { DatePicker as DatePickerComponent } from './shared/ui/date-picker';

export * from './shared/ui';

// Heavy-компоненты живут в своих подпутях (docs/architecture/EXPORT-SUBPATHS.md).
// Явный экспорт имеет приоритет над `export *` выше. Значение то же самое, но
// `@deprecated` стоит только на корневом имени, а не на исходном компоненте.
// Шаг B (следующий major) уберёт эти два экспорта из корня.

/**
 * `DatePicker` is a button that opens a calendar in a popover.
 *
 * ## Features
 * - Single, multiple and range selection
 *
 * ## Examples
 * ```tsx
 * <DatePicker value={date} onValueChange={setDate} />
 * ```
 *
 * ### Props
 * - `mode`, `value`, `defaultValue`, `onValueChange`, `min`, `max`, `name` - See `DatePickerProps`
 *
 * ### Returns
 * - A `<div>` with the trigger button; `ref` points to it
 *
 * @deprecated Import from `@sloi/ui-kit/date-picker`. The root export will be removed in the next major.
 */
export const DatePicker = DatePickerComponent;

/**
 * `DataTableV2` is a `DataTable` with column pinning, column resizing and row virtualization.
 *
 * ## Features
 * - Sorting, pagination and selection
 * - Pinning, resizing and virtualization
 *
 * ## Examples
 * ```tsx
 * <DataTableV2 data={users} rowKey='id' columns={[{ id: 'name', header: 'Name', accessor: 'name' }]} />
 * ```
 *
 * ### Props
 * - `data`, `columns`, `rowKey` and the other `DataTableV2Props`
 *
 * ### Returns
 * - A `<div>` with the table; `ref` points to it
 *
 * @deprecated Import from `@sloi/ui-kit/data-table-v2`. The root export will be removed in the next major.
 */
export const DataTableV2 = DataTableV2Component;
