import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ForwardedRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
  type RefAttributes,
  type UIEvent
} from 'react';
import { Button } from '../button';
import { Pagination } from '../pagination';
import { Checkbox } from '../primitives/checkbox';
import {
  Popover,
  PopoverContent,
  PopoverPortal,
  PopoverTrigger
} from '../primitives/popover';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
  type TableAlign,
  type TableDensity
} from '../table';
import { cn } from '../../lib/cn/cn';
import { getInlineDirectionSign, resolveInlineDirection, type InlineDirection } from '../../lib/direction/resolve-inline-direction';
import { useRestorePersistedState } from '../../lib/persisted-state/use-restore-persisted-state';
import styles from './data-table-v2.module.scss';

type SortDirection = 'asc' | 'desc';
type SortValue = string | number | boolean | Date | null | undefined;
type SortAccessor<T> = keyof T | ((row: T) => SortValue);

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Current sorting of a {@link DataTableV2}.
 *
 * ### Props
 * - `columnId` - Id of the sorted column.
 * - `direction` - `'asc'` or `'desc'`.
 */
export type DataTableSortState = {
  /**
   * Id of the sorted column.
   */
  columnId: string;
  /**
   * `'asc'` or `'desc'`.
   */
  direction: SortDirection;
};

/** Key of a selected row, the stringified `rowKey`. */
export type DataTableSelectionKey = string;
/** Id of a table column. */
export type DataTableColumnId = string;

/**
 * Column visibility settings of a {@link DataTableV2}.
 *
 * ### Props
 * - `visibleColumnIds` - Visible column ids when controlled.
 * - `defaultVisibleColumnIds` - Initially visible column ids. Defaults to all.
 * - `onVisibleColumnIdsChange` - Called with the new visible ids.
 * - `nonHideableColumnIds` - Columns the user cannot hide.
 */
export type DataTableColumnVisibility = {
  /**
   * Visible column ids when controlled.
   */
  visibleColumnIds?: DataTableColumnId[];
  /**
   * Initially visible column ids. Defaults to all.
   */
  defaultVisibleColumnIds?: DataTableColumnId[];
  /**
   * Called with the new visible ids.
   */
  onVisibleColumnIdsChange?: (ids: DataTableColumnId[]) => void;
  /**
   * Columns the user cannot hide.
   */
  nonHideableColumnIds?: DataTableColumnId[];
};

/**
 * Selection state passed to `renderBulkActions`.
 *
 * ### Props
 * - `selectedKeys` - Keys of the selected rows.
 * - `selectedRows` - The selected rows.
 * - `selectedCount` - Number of selected rows.
 * - `clearSelection` - Clears the selection.
 */
export type DataTableRowSelectionContext<T> = {
  /**
   * Keys of the selected rows.
   */
  selectedKeys: DataTableSelectionKey[];
  /**
   * The selected rows.
   */
  selectedRows: T[];
  /**
   * Number of selected rows.
   */
  selectedCount: number;
  /**
   * Clears the selection.
   */
  clearSelection: () => void;
};

/**
 * Row selection settings of a {@link DataTableV2}.
 *
 * ### Props
 * - `selectedKeys` - Selected keys when controlled.
 * - `defaultSelectedKeys` - Initially selected keys.
 * - `onSelectedKeysChange` - Called with the new keys and their rows.
 * - `getRowDisabled` - Returns `true` for rows that cannot be selected.
 * - `showSelectAll` - Shows the select-all checkbox for the current page.
 * - `renderBulkActions` - Renders actions for the selected rows.
 */
export interface DataTableRowSelection<T> {
  /**
   * Selected keys when controlled.
   */
  selectedKeys?: Array<string | number>;
  /**
   * Initially selected keys.
   */
  defaultSelectedKeys?: Array<string | number>;
  /**
   * Called with the new keys and their rows.
   */
  onSelectedKeysChange?: (selectedKeys: DataTableSelectionKey[], selectedRows: T[]) => void;
  /**
   * Returns `true` for rows that cannot be selected.
   */
  getRowDisabled?: (row: T, index: number) => boolean;
  /**
   * Shows the select-all checkbox for the current page.
   * @default true
   */
  showSelectAll?: boolean;
  /**
   * Renders actions for the selected rows.
   */
  renderBulkActions?: (context: DataTableRowSelectionContext<T>) => ReactNode;
}

/**
 * One column of a {@link DataTableV2}.
 *
 * ### Props
 * - `id` - Unique id of the column.
 * - `header` - Header content.
 * - `accessor` - Property name or function that gives the cell content.
 * - `cell` - Custom cell renderer; takes priority over `accessor`.
 * - `sortable` - Lets the user sort by this column.
 * - `sortAccessor` - Value used for sorting. Set it when the cell content is not plain text or a number.
 * - `align` - Alignment of the header and cells.
 * - `width` - Width of the column. Pinning offsets use numbers and `px` strings; other values count as 180 px.
 */
export interface DataTableColumn<T> {
  /**
   * Unique id of the column.
   */
  id: string;
  /**
   * Header content.
   */
  header: ReactNode;
  /**
   * Property name or function that gives the cell content.
   */
  accessor?: keyof T | ((row: T) => ReactNode);
  /**
   * Custom cell renderer; takes priority over `accessor`.
   */
  cell?: (row: T) => ReactNode;
  /**
   * Lets the user sort by this column.
   * @default false
   */
  sortable?: boolean;
  /**
   * Value used for sorting. Set it when the cell content is not plain text or a number.
   */
  sortAccessor?: SortAccessor<T>;
  /**
   * Alignment of the header and cells.
   */
  align?: TableAlign;
  /**
   * Width of the column. Pinning offsets use numbers and `px` strings; other values count as 180 px.
   */
  width?: number | string;
}

interface DataTableCommonProps<T extends object>
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Rows. In server mode, the rows of the current page.
   */
  data: T[];
  /**
   * Column definitions.
   */
  columns: DataTableColumn<T>[];
  /**
   * Property name or function that gives a unique key of a row.
   */
  rowKey: keyof T | ((row: T, index: number) => string | number);
  /**
   * Shows a loading row instead of data.
   * @default false
   */
  loading?: boolean;
  /**
   * Shown when there are no rows.
   * @default 'No results found.'
   */
  emptyMessage?: ReactNode;
  /**
   * Alternating row background.
   * @default false
   */
  striped?: boolean;
  /**
   * Sticky header.
   * @default false
   */
  stickyHeader?: boolean;
  /**
   * Row height.
   * @default 'comfortable'
   */
  density?: TableDensity;
  /**
   * Current page, from 1, when controlled.
   */
  page?: number;
  /**
   * Initial page.
   * @default 1
   */
  defaultPage?: number;
  /**
   * Called with the new page.
   */
  onPageChange?: (page: number) => void;
  /**
   * Rows per page when controlled.
   */
  pageSize?: number;
  /**
   * Initial page size.
   * @default 10
   */
  defaultPageSize?: number;
  /**
   * Called with the new page size.
   */
  onPageSizeChange?: (pageSize: number) => void;
  /**
   * Choices of the page size select.
   * @default [10, 20, 50]
   */
  pageSizeOptions?: number[];
  /**
   * Shows pagination. Without it client mode renders all rows.
   * @default true
   */
  showPagination?: boolean;
  /**
   * Shows the page size select.
   * @default true
   */
  showPageSizeSelector?: boolean;
  /**
   * Sorting when controlled.
   */
  sort?: DataTableSortState;
  /**
   * Initial sorting.
   */
  defaultSort?: DataTableSortState;
  /**
   * Called with the new sorting, or `undefined` when it is removed.
   */
  onSortChange?: (sort: DataTableSortState | undefined) => void;
  /**
   * Makes rows clickable. Stop propagation in interactive cells.
   */
  onRowClick?: (row: T, index: number) => void;
  /**
   * Enables row checkboxes and bulk actions.
   */
  rowSelection?: DataTableRowSelection<T>;
  /**
   * Enables the "Columns" menu.
   */
  columnVisibility?: DataTableColumnVisibility;
  /**
   * `localStorage` key for sort, page, page size and visible columns. Pinning and widths are not saved.
   */
  persistStateKey?: string;
}

type DataTableClientModeProps = {
  /**
   * `'client'` (default): the table sorts and paginates `data` itself.
   */
  processingMode?: 'client';
  /**
   * Total number of rows; required in server mode.
   */
  totalItems?: number;
};

type DataTableServerModeProps = {
  /**
   * `'server'`: the caller sorts and paginates.
   */
  processingMode: 'server';
  /**
   * Total number of rows; required in server mode.
   */
  totalItems: number;
};

/**
 * Base props shared with `DataTable`.
 *
 * ### Props
 * - `data` - Rows. In server mode, the rows of the current page.
 * - `columns` - Column definitions.
 * - `rowKey` - Property name or function that gives a unique key of a row.
 * - `loading` - Shows a loading row instead of data.
 * - `emptyMessage` - Shown when there are no rows.
 * - `striped` - Alternating row background.
 * - `stickyHeader` - Sticky header.
 * - `density` - Row height.
 * - `page` - Current page, from 1, when controlled.
 * - `defaultPage` - Initial page.
 * - `onPageChange` - Called with the new page.
 * - `pageSize` - Rows per page when controlled.
 * - `defaultPageSize` - Initial page size.
 * - `onPageSizeChange` - Called with the new page size.
 * - `pageSizeOptions` - Choices of the page size select.
 * - `showPagination` - Shows pagination. Without it client mode renders all rows.
 * - `showPageSizeSelector` - Shows the page size select.
 * - `sort` - Sorting when controlled.
 * - `defaultSort` - Initial sorting.
 * - `onSortChange` - Called with the new sorting, or `undefined` when it is removed.
 * - `onRowClick` - Makes rows clickable. Stop propagation in interactive cells.
 * - `rowSelection` - Enables row checkboxes and bulk actions.
 * - `columnVisibility` - Enables the "Columns" menu.
 * - `persistStateKey` - `localStorage` key for sort, page, page size and visible columns. Pinning and widths are not saved.
 * - `processingMode` - `'client'` (default) or `'server'`
 * - `totalItems` - Total rows, required in server mode
 */
export type DataTableProps<T extends object> = DataTableCommonProps<T> &
  (DataTableClientModeProps | DataTableServerModeProps);

/** Side a column is pinned to. */
export type DataTablePinSide = 'left' | 'right';

/**
 * Pinned columns of a {@link DataTableV2}.
 *
 * ### Props
 * - `left` - Ids pinned to the left, in order.
 * - `right` - Ids pinned to the right, in order.
 */
export interface DataTableV2ColumnPinningState {
  /**
   * Ids pinned to the left, in order.
   */
  left: DataTableColumnId[];
  /**
   * Ids pinned to the right, in order.
   */
  right: DataTableColumnId[];
}

/**
 * Column pinning props of {@link DataTableV2}.
 *
 * ### Props
 * - `enableColumnPinning` - Shows the "Pin columns" menu and applies pinning.
 * - `pinnedColumns` - Pinned columns when controlled.
 * - `defaultPinnedColumns` - Initially pinned columns.
 * - `onPinnedColumnsChange` - Called with the new pinning.
 */
export interface DataTableV2PinningProps {
  /**
   * Shows the "Pin columns" menu and applies pinning.
   * @default false
   */
  enableColumnPinning?: boolean;
  /**
   * Pinned columns when controlled.
   */
  pinnedColumns?: DataTableV2ColumnPinningState;
  /**
   * Initially pinned columns.
   */
  defaultPinnedColumns?: DataTableV2ColumnPinningState;
  /**
   * Called with the new pinning.
   */
  onPinnedColumnsChange?: (state: DataTableV2ColumnPinningState) => void;
}

/** Column widths in px, keyed by column id. */
export interface DataTableV2ColumnSizeState {
  [columnId: DataTableColumnId]: number;
}

/**
 * Column resize props of {@link DataTableV2}.
 *
 * ### Props
 * - `enableColumnResize` - Shows resize handles for pointer and keyboard.
 * - `columnSizes` - Widths when controlled.
 * - `defaultColumnSizes` - Initial widths.
 * - `onColumnSizesChange` - Called with the new widths.
 * - `minColumnWidth` - Smallest width in px, at least 48.
 * - `maxColumnWidth` - Largest width in px.
 */
export interface DataTableV2ResizeProps {
  /**
   * Shows resize handles for pointer and keyboard.
   * @default false
   */
  enableColumnResize?: boolean;
  /**
   * Widths when controlled.
   */
  columnSizes?: DataTableV2ColumnSizeState;
  /**
   * Initial widths.
   */
  defaultColumnSizes?: DataTableV2ColumnSizeState;
  /**
   * Called with the new widths.
   */
  onColumnSizesChange?: (state: DataTableV2ColumnSizeState) => void;
  /**
   * Smallest width in px, at least 48.
   * @default 96
   */
  minColumnWidth?: number;
  /**
   * Largest width in px.
   * @default 640
   */
  maxColumnWidth?: number;
}

/**
 * Row virtualization props of {@link DataTableV2}.
 *
 * ### Props
 * - `enableVirtualization` - Renders only the rows near the visible area.
 * - `rowHeight` - Height of every row in px, at least 24. All rows must have this height.
 * - `overscan` - Extra rows rendered above and below.
 */
export interface DataTableV2VirtualizationProps {
  /**
   * Renders only the rows near the visible area.
   * @default false
   */
  enableVirtualization?: boolean;
  /**
   * Height of every row in px, at least 24. All rows must have this height.
   * @default 44
   */
  rowHeight?: number;
  /**
   * Extra rows rendered above and below.
   * @default 6
   */
  overscan?: number;
}

/**
 * Props of {@link DataTableV2}.
 *
 * ### Props
 * - `data` - Rows. In server mode, the rows of the current page.
 * - `columns` - Column definitions.
 * - `rowKey` - Property name or function that gives a unique key of a row.
 * - `loading` - Shows a loading row instead of data.
 * - `emptyMessage` - Shown when there are no rows.
 * - `striped` - Alternating row background.
 * - `stickyHeader` - Sticky header.
 * - `density` - Row height.
 * - `page` - Current page, from 1, when controlled.
 * - `defaultPage` - Initial page.
 * - `onPageChange` - Called with the new page.
 * - `pageSize` - Rows per page when controlled.
 * - `defaultPageSize` - Initial page size.
 * - `onPageSizeChange` - Called with the new page size.
 * - `pageSizeOptions` - Choices of the page size select.
 * - `showPagination` - Shows pagination. Without it client mode renders all rows.
 * - `showPageSizeSelector` - Shows the page size select.
 * - `sort` - Sorting when controlled.
 * - `defaultSort` - Initial sorting.
 * - `onSortChange` - Called with the new sorting, or `undefined` when it is removed.
 * - `onRowClick` - Makes rows clickable. Stop propagation in interactive cells.
 * - `rowSelection` - Enables row checkboxes and bulk actions.
 * - `columnVisibility` - Enables the "Columns" menu.
 * - `persistStateKey` - `localStorage` key for sort, page, page size and visible columns. Pinning and widths are not saved.
 * - `processingMode` - `'client'` (default) or `'server'`
 * - `totalItems` - Total rows, required in server mode
 * - `enableColumnPinning` - Shows the "Pin columns" menu and applies pinning.
 * - `pinnedColumns` - Pinned columns when controlled.
 * - `defaultPinnedColumns` - Initially pinned columns.
 * - `onPinnedColumnsChange` - Called with the new pinning.
 * - `enableColumnResize` - Shows resize handles for pointer and keyboard.
 * - `columnSizes` - Widths when controlled.
 * - `defaultColumnSizes` - Initial widths.
 * - `onColumnSizesChange` - Called with the new widths.
 * - `minColumnWidth` - Smallest width in px, at least 48.
 * - `maxColumnWidth` - Largest width in px.
 * - `enableVirtualization` - Renders only the rows near the visible area.
 * - `rowHeight` - Height of every row in px, at least 24. All rows must have this height.
 * - `overscan` - Extra rows rendered above and below.
 * - Other `<div>` attributes
 */
export type DataTableV2Props<T extends object> = DataTableProps<T> &
  DataTableV2PinningProps &
  DataTableV2ResizeProps &
  DataTableV2VirtualizationProps;

const getCellContent = <T extends object>(column: DataTableColumn<T>, row: T) => {
  if (column.cell) {
    return column.cell(row);
  }

  if (typeof column.accessor === 'function') {
    return column.accessor(row);
  }

  if (column.accessor) {
    return row[column.accessor] as ReactNode;
  }

  return null;
};

const getSortValue = <T extends object>(column: DataTableColumn<T>, row: T): SortValue => {
  if (column.sortAccessor) {
    if (typeof column.sortAccessor === 'function') {
      return column.sortAccessor(row);
    }

    return row[column.sortAccessor] as SortValue;
  }

  if (typeof column.accessor === 'string') {
    return row[column.accessor] as SortValue;
  }

  if (typeof column.accessor === 'function') {
    return column.accessor(row) as SortValue;
  }

  return null;
};

const normalizeSortValue = (value: SortValue): number | string => {
  if (value instanceof Date) {
    return value.getTime();
  }

  if (typeof value === 'number') {
    return value;
  }

  if (typeof value === 'boolean') {
    return value ? 1 : 0;
  }

  if (value == null) {
    return '';
  }

  return String(value).toLocaleLowerCase();
};

const sortIndicator = (isActive: boolean, direction: SortDirection | undefined) => {
  if (!isActive) {
    return '↕';
  }

  return direction === 'asc' ? '▲' : '▼';
};

const normalizeSelectionKeys = (keys: Array<string | number> | undefined) => {
  return Array.from(new Set((keys ?? []).map((key) => String(key))));
};

const getColumnLabel = (header: ReactNode, fallbackColumnId: string) => {
  if (typeof header === 'string' || typeof header === 'number') {
    return String(header);
  }

  return fallbackColumnId;
};

const arePinnedColumnsEqual = (
  left: DataTableV2ColumnPinningState,
  right: DataTableV2ColumnPinningState
) =>
  left.left.length === right.left.length &&
  left.right.length === right.right.length &&
  left.left.every((id, index) => id === right.left[index]) &&
  left.right.every((id, index) => id === right.right[index]);

const DEFAULT_PINNED_COLUMN_WIDTH_PX = 180;
const DEFAULT_MIN_COLUMN_WIDTH_PX = 96;
const DEFAULT_MAX_COLUMN_WIDTH_PX = 640;
const RESIZE_KEYBOARD_STEP_PX = 12;
const RESIZE_KEYBOARD_STEP_LARGE_PX = 24;
const DEFAULT_VIRTUAL_ROW_HEIGHT_PX = 44;
const DEFAULT_VIRTUAL_OVERSCAN_ROWS = 6;
const DEFAULT_VIRTUAL_VIEWPORT_HEIGHT_PX = 440;

type DataTableVirtualWindow = {
  startIndex: number;
  endIndexExclusive: number;
  topSpacerHeight: number;
  bottomSpacerHeight: number;
};

type ResolveVirtualWindowOptions = {
  totalRows: number;
  rowHeight: number;
  viewportHeight: number;
  scrollTop: number;
  overscan: number;
  forceVisibleIndex?: number;
};

const resolveVirtualWindow = (options: ResolveVirtualWindowOptions): DataTableVirtualWindow => {
  const totalRows = Math.max(0, Math.floor(options.totalRows));
  const rowHeight = Math.max(1, Math.floor(options.rowHeight));
  const viewportHeight = Math.max(rowHeight, Math.floor(options.viewportHeight));
  const overscan = Math.max(0, Math.floor(options.overscan));
  const maxScrollTop = Math.max(0, totalRows * rowHeight - viewportHeight);
  const safeScrollTop = clamp(options.scrollTop, 0, maxScrollTop);

  if (totalRows === 0) {
    return {
      startIndex: 0,
      endIndexExclusive: 0,
      topSpacerHeight: 0,
      bottomSpacerHeight: 0
    };
  }

  const visibleStart = Math.floor(safeScrollTop / rowHeight);
  const visibleCount = Math.ceil(viewportHeight / rowHeight);
  let startIndex = clamp(visibleStart - overscan, 0, totalRows);
  let endIndexExclusive = clamp(visibleStart + visibleCount + overscan, startIndex + 1, totalRows);

  if (typeof options.forceVisibleIndex === 'number') {
    const focusedIndex = clamp(Math.floor(options.forceVisibleIndex), 0, Math.max(0, totalRows - 1));
    if (focusedIndex < startIndex) {
      startIndex = focusedIndex;
    }
    if (focusedIndex >= endIndexExclusive) {
      endIndexExclusive = focusedIndex + 1;
    }
    if (endIndexExclusive > totalRows) {
      endIndexExclusive = totalRows;
    }
  }

  return {
    startIndex,
    endIndexExclusive,
    topSpacerHeight: startIndex * rowHeight,
    bottomSpacerHeight: Math.max(0, (totalRows - endIndexExclusive) * rowHeight)
  };
};

const normalizePinnedColumns = (
  state: DataTableV2ColumnPinningState | undefined,
  availableColumnIds: DataTableColumnId[]
): DataTableV2ColumnPinningState => {
  const availableSet = new Set(availableColumnIds);
  const left = Array.from(
    new Set((state?.left ?? []).map((id) => String(id)).filter((id) => availableSet.has(id)))
  );
  const right = Array.from(
    new Set(
      (state?.right ?? [])
        .map((id) => String(id))
        .filter((id) => availableSet.has(id) && !left.includes(id))
    )
  );

  return { left, right };
};

const normalizeColumnSizes = (
  state: DataTableV2ColumnSizeState | undefined,
  availableColumnIds: DataTableColumnId[],
  minWidth: number,
  maxWidth: number
): DataTableV2ColumnSizeState => {
  if (!state) {
    return {};
  }

  const availableSet = new Set(availableColumnIds);
  const normalizedEntries = Object.entries(state)
    .filter(([columnId]) => availableSet.has(columnId))
    .map(([columnId, width]) => [columnId, clamp(Number(width), minWidth, maxWidth)] as const)
    .filter(([, width]) => Number.isFinite(width));

  return Object.fromEntries(normalizedEntries);
};

const areColumnSizesEqual = (
  left: DataTableV2ColumnSizeState,
  right: DataTableV2ColumnSizeState
) => {
  const leftEntries = Object.entries(left);
  const rightEntries = Object.entries(right);
  if (leftEntries.length !== rightEntries.length) {
    return false;
  }

  return leftEntries.every(([columnId, width]) => right[columnId] === width);
};

const resolveColumnWidthPx = <T extends object>(column: DataTableColumn<T>) => {
  if (typeof column.width === 'number' && Number.isFinite(column.width) && column.width > 0) {
    return column.width;
  }

  if (typeof column.width === 'string') {
    const pxValue = Number.parseFloat(column.width);
    if (column.width.endsWith('px') && Number.isFinite(pxValue) && pxValue > 0) {
      return pxValue;
    }
  }

  return DEFAULT_PINNED_COLUMN_WIDTH_PX;
};

const getColumnPinStateLabel = (side: DataTablePinSide | 'none') => {
  if (side === 'left') {
    return 'Pinned left';
  }

  if (side === 'right') {
    return 'Pinned right';
  }

  return 'Not pinned';
};

type DataTablePersistedState = {
  version: 'v1';
  sort?: DataTableSortState;
  page?: number;
  pageSize?: number;
  visibleColumnIds?: DataTableColumnId[];
};

function DataTableInner<T extends object>(
  rawProps: DataTableV2Props<T>,
  ref: ForwardedRef<HTMLDivElement>
) {
  const {
    className,
    data,
    columns,
    rowKey,
    loading = false,
    emptyMessage = 'No results found.',
    striped = false,
    stickyHeader = false,
    density = 'comfortable',
    page,
    defaultPage = 1,
    onPageChange,
    pageSize,
    defaultPageSize = 10,
    onPageSizeChange,
    pageSizeOptions = [10, 20, 50],
    showPagination = true,
    showPageSizeSelector = true,
    processingMode = 'client',
    totalItems,
    sort,
    defaultSort,
    onSortChange,
    onRowClick,
    rowSelection,
    columnVisibility,
    persistStateKey,
    enableColumnPinning = false,
    pinnedColumns,
    defaultPinnedColumns,
    onPinnedColumnsChange,
    enableColumnResize = false,
    columnSizes,
    defaultColumnSizes,
    onColumnSizesChange,
    minColumnWidth = DEFAULT_MIN_COLUMN_WIDTH_PX,
    maxColumnWidth = DEFAULT_MAX_COLUMN_WIDTH_PX,
    enableVirtualization = false,
    rowHeight = DEFAULT_VIRTUAL_ROW_HEIGHT_PX,
    overscan = DEFAULT_VIRTUAL_OVERSCAN_ROWS,
    ...props
  } = rawProps;

  const isSortControlled = Object.prototype.hasOwnProperty.call(rawProps, 'sort');
  const isPageControlled = Object.prototype.hasOwnProperty.call(rawProps, 'page');
  const isPageSizeControlled = Object.prototype.hasOwnProperty.call(rawProps, 'pageSize');
  const isColumnVisibilityControlled = Boolean(
    columnVisibility && Object.prototype.hasOwnProperty.call(columnVisibility, 'visibleColumnIds')
  );
  const isSelectionControlled = Boolean(
    rowSelection && Object.prototype.hasOwnProperty.call(rowSelection, 'selectedKeys')
  );
  const isPinnedColumnsControlled = Object.prototype.hasOwnProperty.call(rawProps, 'pinnedColumns');
  const isColumnSizesControlled = Object.prototype.hasOwnProperty.call(rawProps, 'columnSizes');
  const isServerMode = processingMode === 'server';
  const normalizedMinColumnWidth = Math.max(48, Math.floor(minColumnWidth));
  const normalizedMaxColumnWidth = Math.max(normalizedMinColumnWidth, Math.floor(maxColumnWidth));
  const normalizedVirtualRowHeight = Math.max(24, Math.floor(rowHeight));
  const normalizedVirtualOverscan = Math.max(0, Math.floor(overscan));

  const [internalSort, setInternalSort] = useState<DataTableSortState | undefined>(defaultSort);
  const [internalPage, setInternalPage] = useState(defaultPage);
  const [internalPageSize, setInternalPageSize] = useState(defaultPageSize);
  const [internalSelectedKeys, setInternalSelectedKeys] = useState<DataTableSelectionKey[]>(
    normalizeSelectionKeys(rowSelection?.defaultSelectedKeys)
  );
  const [internalVisibleColumnIds, setInternalVisibleColumnIds] = useState<DataTableColumnId[]>(() => {
    const defaultVisibleIds = columnVisibility?.defaultVisibleColumnIds;
    const normalizedDefaults = Array.from(new Set((defaultVisibleIds ?? []).map((id) => String(id))));
    return normalizedDefaults.length > 0 ? normalizedDefaults : columns.map((column) => column.id);
  });
  const [internalPinnedColumns, setInternalPinnedColumns] = useState<DataTableV2ColumnPinningState>(() =>
    normalizePinnedColumns(defaultPinnedColumns, columns.map((column) => column.id))
  );
  const [internalColumnSizes, setInternalColumnSizes] = useState<DataTableV2ColumnSizeState>(() =>
    normalizeColumnSizes(
      defaultColumnSizes,
      columns.map((column) => column.id),
      normalizedMinColumnWidth,
      normalizedMaxColumnWidth
    )
  );
  // Last values the parent already knows about, set by user actions. The notify effect compares
  // with them to report only normalization and not to duplicate onChange.
  const reportedPinnedColumnsRef = useRef(internalPinnedColumns);
  const reportedColumnSizesRef = useRef(internalColumnSizes);
  const activeResizeRef = useRef<{
    columnId: DataTableColumnId;
    startX: number;
    startWidth: number;
    direction: InlineDirection;
  } | null>(null);
  const resizePointerMoveListenerRef = useRef<((event: PointerEvent) => void) | null>(null);
  const resizePointerUpListenerRef = useRef<(() => void) | null>(null);
  const virtualViewportRef = useRef<HTMLDivElement | null>(null);
  const [focusedVirtualRowKey, setFocusedVirtualRowKey] = useState<DataTableSelectionKey | null>(null);
  const [virtualScrollTop, setVirtualScrollTop] = useState(0);
  const [virtualViewportHeight, setVirtualViewportHeight] = useState(DEFAULT_VIRTUAL_VIEWPORT_HEIGHT_PX);

  const resolveRowKey = useCallback((row: T, index: number) => {
    if (typeof rowKey === 'function') {
      return String(rowKey(row, index));
    }

    return String(row[rowKey]);
  }, [rowKey]);

  const activeSort = isSortControlled ? sort : internalSort;
  const activePageSize = Math.max(1, isPageSizeControlled ? pageSize ?? defaultPageSize : internalPageSize);
  const allColumnIds = useMemo(() => columns.map((column) => column.id), [columns]);
  const allColumnIdsSet = useMemo(() => new Set(allColumnIds), [allColumnIds]);
  const nonHideableColumnIds = useMemo(
    () =>
      new Set(
        (columnVisibility?.nonHideableColumnIds ?? [])
          .map((columnId) => String(columnId))
          .filter((columnId) => allColumnIdsSet.has(columnId))
      ),
    [allColumnIdsSet, columnVisibility?.nonHideableColumnIds]
  );
  const normalizeVisibleColumnIds = useCallback((columnIds: Array<string | number> | undefined) => {
    const sourceColumnIds = (columnIds ?? allColumnIds)
      .map((columnId) => String(columnId))
      .filter((columnId) => allColumnIdsSet.has(columnId));

    const ensuredColumnIds = Array.from(
      new Set([
        ...(sourceColumnIds.length > 0 ? sourceColumnIds : allColumnIds),
        ...Array.from(nonHideableColumnIds)
      ])
    );

    if (ensuredColumnIds.length === 0) {
      return allColumnIds;
    }

    return allColumnIds.filter((columnId) => ensuredColumnIds.includes(columnId));
  }, [allColumnIds, allColumnIdsSet, nonHideableColumnIds]);
  const activeVisibleColumnIdsRaw = isColumnVisibilityControlled
    ? columnVisibility?.visibleColumnIds
    : internalVisibleColumnIds;
  const activeVisibleColumnIds = useMemo(
    () => normalizeVisibleColumnIds(activeVisibleColumnIdsRaw),
    [activeVisibleColumnIdsRaw, normalizeVisibleColumnIds]
  );
  const visibleColumnIdsSet = useMemo(() => new Set(activeVisibleColumnIds), [activeVisibleColumnIds]);
  const visibleColumns = useMemo(
    () => columns.filter((column) => visibleColumnIdsSet.has(column.id)),
    [columns, visibleColumnIdsSet]
  );
  const activePinnedColumnsRaw = isPinnedColumnsControlled ? pinnedColumns : internalPinnedColumns;
  const activePinnedColumns = useMemo(
    () => normalizePinnedColumns(activePinnedColumnsRaw, allColumnIds),
    [activePinnedColumnsRaw, allColumnIds]
  );
  const activeColumnSizesRaw = isColumnSizesControlled ? columnSizes : internalColumnSizes;
  const activeColumnSizes = useMemo(
    () => normalizeColumnSizes(activeColumnSizesRaw, allColumnIds, normalizedMinColumnWidth, normalizedMaxColumnWidth),
    [activeColumnSizesRaw, allColumnIds, normalizedMaxColumnWidth, normalizedMinColumnWidth]
  );
  // Uncontrolled state is cleaned of stale ids and clamped during render instead of in an effect.
  // The effects below notify the parent.
  if (!isPinnedColumnsControlled && !arePinnedColumnsEqual(activePinnedColumns, internalPinnedColumns)) {
    setInternalPinnedColumns(activePinnedColumns);
  }
  if (!isColumnSizesControlled && !areColumnSizesEqual(activeColumnSizes, internalColumnSizes)) {
    setInternalColumnSizes(activeColumnSizes);
  }
  const columnByIdMap = useMemo(
    () => new Map(columns.map((column) => [column.id, column])),
    [columns]
  );
  const resolvedColumnWidths = useMemo(() => {
    const nextMap = new Map<DataTableColumnId, number>();
    for (const column of columns) {
      const widthOverride = activeColumnSizes[column.id];
      if (typeof widthOverride === 'number' && Number.isFinite(widthOverride)) {
        nextMap.set(column.id, clamp(widthOverride, normalizedMinColumnWidth, normalizedMaxColumnWidth));
        continue;
      }

      nextMap.set(column.id, resolveColumnWidthPx(column));
    }
    return nextMap;
  }, [activeColumnSizes, columns, normalizedMaxColumnWidth, normalizedMinColumnWidth]);
  const orderedVisibleColumns = useMemo(() => {
    if (!enableColumnPinning) {
      return visibleColumns;
    }

    const visibleMap = new Map(visibleColumns.map((column) => [column.id, column]));
    const leftPinnedColumns = activePinnedColumns.left
      .map((columnId) => visibleMap.get(columnId))
      .filter((column): column is DataTableColumn<T> => Boolean(column));
    const rightPinnedColumns = activePinnedColumns.right
      .map((columnId) => visibleMap.get(columnId))
      .filter((column): column is DataTableColumn<T> => Boolean(column));
    const pinnedColumnIds = new Set([
      ...leftPinnedColumns.map((column) => column.id),
      ...rightPinnedColumns.map((column) => column.id)
    ]);
    const middleColumns = visibleColumns.filter((column) => !pinnedColumnIds.has(column.id));

    return [...leftPinnedColumns, ...middleColumns, ...rightPinnedColumns];
  }, [activePinnedColumns.left, activePinnedColumns.right, enableColumnPinning, visibleColumns]);
  const pinnedColumnMeta = useMemo(() => {
    const meta = new Map<DataTableColumnId, { side: DataTablePinSide; offset: number }>();
    if (!enableColumnPinning) {
      return meta;
    }

    const visibleMap = new Map(orderedVisibleColumns.map((column) => [column.id, column]));
    let leftOffset = 0;
    for (const columnId of activePinnedColumns.left) {
      const column = visibleMap.get(columnId);
      if (!column) {
        continue;
      }

      meta.set(columnId, { side: 'left', offset: leftOffset });
      leftOffset += resolvedColumnWidths.get(column.id) ?? resolveColumnWidthPx(column);
    }

    let rightOffset = 0;
    for (const columnId of [...activePinnedColumns.right].reverse()) {
      const column = visibleMap.get(columnId);
      if (!column) {
        continue;
      }

      meta.set(columnId, { side: 'right', offset: rightOffset });
      rightOffset += resolvedColumnWidths.get(column.id) ?? resolveColumnWidthPx(column);
    }

    return meta;
  }, [activePinnedColumns.left, activePinnedColumns.right, enableColumnPinning, orderedVisibleColumns, resolvedColumnWidths]);

  const sortedData = useMemo(() => {
    if (isServerMode || !activeSort) {
      return data;
    }

    const targetColumn = visibleColumns.find((column) => column.id === activeSort.columnId && column.sortable);
    if (!targetColumn) {
      return data;
    }

    const directionMultiplier = activeSort.direction === 'asc' ? 1 : -1;

    return data
      .map((row, index) => ({ row, index }))
      .sort((leftItem, rightItem) => {
        const leftValue = normalizeSortValue(getSortValue(targetColumn, leftItem.row));
        const rightValue = normalizeSortValue(getSortValue(targetColumn, rightItem.row));

        let compareResult: number;
        if (typeof leftValue === 'number' && typeof rightValue === 'number') {
          compareResult = leftValue - rightValue;
        } else {
          compareResult = String(leftValue).localeCompare(String(rightValue), undefined, {
            numeric: true,
            sensitivity: 'base'
          });
        }

        if (compareResult === 0) {
          return leftItem.index - rightItem.index;
        }

        return compareResult * directionMultiplier;
      })
      .map((item) => item.row);
  }, [activeSort, data, isServerMode, visibleColumns]);

  const resolvedTotalItems = isServerMode ? Math.max(0, totalItems ?? data.length) : sortedData.length;
  const totalPages = Math.max(1, Math.ceil(resolvedTotalItems / activePageSize));
  const unsafePage = isPageControlled ? page ?? defaultPage : internalPage;
  const currentPage = clamp(unsafePage, 1, totalPages);

  const displayData = useMemo(() => {
    if (isServerMode || !showPagination) {
      return sortedData;
    }

    const start = (currentPage - 1) * activePageSize;
    return sortedData.slice(start, start + activePageSize);
  }, [activePageSize, currentPage, isServerMode, showPagination, sortedData]);

  // Restores persisted state once per key, during render; `useSyncExternalStore` inside the hook
  // makes it safe for SSR and hydration and avoids a frame with default values.
  const { restore: persistedRestore, isRestored: isPersistedStateRestored } =
    useRestorePersistedState(persistStateKey);
  if (persistedRestore?.raw) {
    try {
      const parsedState = JSON.parse(persistedRestore.raw) as DataTablePersistedState;
      if (parsedState?.version === 'v1') {
        if (!isSortControlled && parsedState.sort) {
          setInternalSort(parsedState.sort);
        }

        if (!isPageControlled && typeof parsedState.page === 'number' && Number.isFinite(parsedState.page)) {
          setInternalPage(Math.max(1, Math.floor(parsedState.page)));
        }

        if (!isPageSizeControlled && typeof parsedState.pageSize === 'number' && Number.isFinite(parsedState.pageSize)) {
          setInternalPageSize(Math.max(1, Math.floor(parsedState.pageSize)));
        }

        if (!isColumnVisibilityControlled && columnVisibility) {
          setInternalVisibleColumnIds(normalizeVisibleColumnIds(parsedState.visibleColumnIds));
        }
      }
    } catch {
      // Ignore malformed persisted state and fall back to default runtime state.
    }
  }

  useEffect(() => {
    if (!persistStateKey || typeof window === 'undefined' || !isPersistedStateRestored) {
      return;
    }

    const persistedState: DataTablePersistedState = {
      version: 'v1',
      sort: activeSort ?? undefined,
      page: currentPage,
      pageSize: activePageSize,
      visibleColumnIds: columnVisibility ? activeVisibleColumnIds : undefined
    };

    try {
      window.localStorage.setItem(persistStateKey, JSON.stringify(persistedState));
    } catch {
      // Ignore persistence failures (private mode, quota, unavailable storage).
    }
  }, [
    activePageSize,
    activeSort,
    activeVisibleColumnIds,
    columnVisibility,
    currentPage,
    isPersistedStateRestored,
    persistStateKey
  ]);

  const selectionRows = useMemo(() => {
    const rowsForSelection = isServerMode ? data : sortedData;
    return rowsForSelection.map((row, index) => {
      const rowIndex = isServerMode ? (currentPage - 1) * activePageSize + index : index;
      return { key: resolveRowKey(row, rowIndex), row, rowIndex };
    });
  }, [activePageSize, currentPage, data, isServerMode, resolveRowKey, sortedData]);

  const knownSelectionKeySet = useMemo(() => new Set(selectionRows.map((item) => item.key)), [selectionRows]);

  const activeSelectedKeysRaw = isSelectionControlled
    ? normalizeSelectionKeys(rowSelection?.selectedKeys)
    : internalSelectedKeys;

  // In server mode `data` is one page, so keys of other pages are kept.
  const activeSelectedKeys = useMemo(() => {
    return isServerMode
      ? activeSelectedKeysRaw
      : activeSelectedKeysRaw.filter((key) => knownSelectionKeySet.has(key));
  }, [activeSelectedKeysRaw, isServerMode, knownSelectionKeySet]);

  // Rows selected on pages that are no longer in `data` (server mode).
  const [selectedRowCache, setSelectedRowCache] = useState(() => new Map<DataTableSelectionKey, T>());
  const findRows = (keys: DataTableSelectionKey[]) => {
    const currentRows = new Map(selectionRows.map((item) => [item.key, item.row]));
    if (!isServerMode) {
      const keySet = new Set(keys);
      return selectionRows.filter((item) => keySet.has(item.key)).map((item) => item.row);
    }
    return keys.flatMap((key) => {
      const row = currentRows.get(key) ?? selectedRowCache.get(key);
      return row === undefined ? [] : [row];
    });
  };

  const selectedKeysSet = useMemo(() => new Set(activeSelectedKeys), [activeSelectedKeys]);

  const selectedRows = findRows(activeSelectedKeys);

  const selectedCount = activeSelectedKeys.length;

  const commitSelectedKeys = (nextSelectedKeys: Array<string | number>) => {
    const normalizedKeys = normalizeSelectionKeys(nextSelectedKeys).filter(
      (key) => isServerMode || knownSelectionKeySet.has(key)
    );
    const nextSelectedRows = findRows(normalizedKeys);
    if (isServerMode) {
      const currentRows = new Map(selectionRows.map((item) => [item.key, item.row]));
      setSelectedRowCache(
        new Map(
          normalizedKeys.flatMap((key) => {
            const row = currentRows.get(key) ?? selectedRowCache.get(key);
            return row === undefined ? [] : [[key, row] as const];
          })
        )
      );
    }
    if (!isSelectionControlled) {
      setInternalSelectedKeys(normalizedKeys);
    }
    rowSelection?.onSelectedKeysChange?.(normalizedKeys, nextSelectedRows);
  };


  const displayRows = useMemo(() => {
    return displayData.map((row, index) => {
      const rowIndex = (currentPage - 1) * activePageSize + index;
      return {
        key: resolveRowKey(row, rowIndex),
        row,
        rowIndex,
        disabled: rowSelection?.getRowDisabled?.(row, rowIndex) ?? false
      };
    });
  }, [activePageSize, currentPage, displayData, resolveRowKey, rowSelection]);

  const shouldVirtualizeRows = enableVirtualization && !loading && displayRows.length > 0;
  const displayRowIndexByKey = useMemo(() => {
    return new Map(displayRows.map((rowItem, index) => [rowItem.key, index]));
  }, [displayRows]);
  // Resets virtualization state when it is off and drops focus of a row that is gone, during render.
  if (!shouldVirtualizeRows) {
    if (virtualScrollTop !== 0) {
      setVirtualScrollTop(0);
    }
    if (virtualViewportHeight !== DEFAULT_VIRTUAL_VIEWPORT_HEIGHT_PX) {
      setVirtualViewportHeight(DEFAULT_VIRTUAL_VIEWPORT_HEIGHT_PX);
    }
    if (focusedVirtualRowKey !== null) {
      setFocusedVirtualRowKey(null);
    }
  } else if (focusedVirtualRowKey !== null && !displayRowIndexByKey.has(focusedVirtualRowKey)) {
    setFocusedVirtualRowKey(null);
  }
  const focusedVirtualRowIndex = useMemo(() => {
    if (!shouldVirtualizeRows || focusedVirtualRowKey === null) {
      return undefined;
    }

    return displayRowIndexByKey.get(focusedVirtualRowKey);
  }, [displayRowIndexByKey, focusedVirtualRowKey, shouldVirtualizeRows]);
  const virtualWindow = useMemo(() => {
    if (!shouldVirtualizeRows) {
      return null;
    }

    return resolveVirtualWindow({
      totalRows: displayRows.length,
      rowHeight: normalizedVirtualRowHeight,
      viewportHeight: virtualViewportHeight,
      scrollTop: virtualScrollTop,
      overscan: normalizedVirtualOverscan,
      forceVisibleIndex: focusedVirtualRowIndex
    });
  }, [
    displayRows.length,
    focusedVirtualRowIndex,
    normalizedVirtualOverscan,
    normalizedVirtualRowHeight,
    shouldVirtualizeRows,
    virtualScrollTop,
    virtualViewportHeight
  ]);
  const visibleDisplayRows = useMemo(() => {
    if (!virtualWindow) {
      return displayRows;
    }

    return displayRows.slice(virtualWindow.startIndex, virtualWindow.endIndexExclusive);
  }, [displayRows, virtualWindow]);

  const handleVirtualViewportScroll = (event: UIEvent<HTMLDivElement>) => {
    const { scrollTop, clientHeight } = event.currentTarget;
    setVirtualScrollTop(scrollTop);
    setVirtualViewportHeight(Math.max(normalizedVirtualRowHeight, clientHeight));
  };

  const handleVirtualRowFocus = (rowSelectionKey: DataTableSelectionKey) => {
    if (!shouldVirtualizeRows) {
      return;
    }

    setFocusedVirtualRowKey(rowSelectionKey);
  };

  const selectableDisplayKeys = useMemo(() => {
    return displayRows.filter((item) => !item.disabled).map((item) => item.key);
  }, [displayRows]);

  const areAllDisplayRowsSelected =
    selectableDisplayKeys.length > 0 && selectableDisplayKeys.every((key) => selectedKeysSet.has(key));

  const hasSomeDisplayRowsSelected =
    selectableDisplayKeys.some((key) => selectedKeysSet.has(key)) && !areAllDisplayRowsSelected;

  const handleSelectAllChange = (nextChecked: boolean | 'indeterminate') => {
    if (nextChecked === true) {
      commitSelectedKeys([...activeSelectedKeys, ...selectableDisplayKeys]);
      return;
    }

    const selectableKeysSet = new Set(selectableDisplayKeys);
    commitSelectedKeys(activeSelectedKeys.filter((key) => !selectableKeysSet.has(key)));
  };

  const handleRowSelectionChange = (rowSelectionKey: DataTableSelectionKey, nextChecked: boolean | 'indeterminate') => {
    if (nextChecked === true) {
      commitSelectedKeys([...activeSelectedKeys, rowSelectionKey]);
      return;
    }

    commitSelectedKeys(activeSelectedKeys.filter((key) => key !== rowSelectionKey));
  };

  const clearSelection = () => {
    commitSelectedKeys([]);
  };

  const rowSelectionContext: DataTableRowSelectionContext<T> = {
    selectedKeys: activeSelectedKeys,
    selectedRows,
    selectedCount,
    clearSelection
  };

  const renderedColumnCount = orderedVisibleColumns.length + (rowSelection ? 1 : 0);

  const commitSort = (nextSort: DataTableSortState | undefined) => {
    if (!isSortControlled) {
      setInternalSort(nextSort);
    }
    onSortChange?.(nextSort);
  };

  const handleSortClick = (columnId: string) => {
    const isCurrent = activeSort?.columnId === columnId;

    if (!isCurrent) {
      commitSort({ columnId, direction: 'asc' });
      return;
    }

    if (activeSort?.direction === 'asc') {
      commitSort({ columnId, direction: 'desc' });
      return;
    }

    commitSort(undefined);
  };

  const handlePageChange = (nextPage: number) => {
    if (!isPageControlled) {
      setInternalPage(nextPage);
    }

    onPageChange?.(nextPage);
  };

  const handlePageSizeChange = (nextPageSize: number) => {
    const normalizedPageSize = Math.max(1, nextPageSize);

    if (!isPageSizeControlled) {
      setInternalPageSize(normalizedPageSize);
    }

    onPageSizeChange?.(normalizedPageSize);
  };

  const commitVisibleColumnIds = (nextVisibleColumnIds: Array<string | number>) => {
    const normalizedIds = normalizeVisibleColumnIds(nextVisibleColumnIds);

    if (!isColumnVisibilityControlled) {
      setInternalVisibleColumnIds(normalizedIds);
    }

    columnVisibility?.onVisibleColumnIdsChange?.(normalizedIds);

    if (activeSort && !normalizedIds.includes(activeSort.columnId)) {
      if (!isSortControlled) {
        setInternalSort(undefined);
      }
      onSortChange?.(undefined);
    }
  };

  const handleColumnVisibilityChange = (columnId: string, nextChecked: boolean | 'indeterminate') => {
    if (nextChecked === true) {
      commitVisibleColumnIds([...activeVisibleColumnIds, columnId]);
      return;
    }

    const nextVisibleColumnIds = activeVisibleColumnIds.filter((id) => id !== columnId);
    if (nextVisibleColumnIds.length === 0) {
      return;
    }

    commitVisibleColumnIds(nextVisibleColumnIds);
  };

  const getColumnPinSide = (columnId: DataTableColumnId): DataTablePinSide | 'none' => {
    if (activePinnedColumns.left.includes(columnId)) {
      return 'left';
    }

    if (activePinnedColumns.right.includes(columnId)) {
      return 'right';
    }

    return 'none';
  };

  const commitPinnedColumns = (nextPinnedColumns: DataTableV2ColumnPinningState) => {
    const normalizedPinnedColumns = normalizePinnedColumns(nextPinnedColumns, allColumnIds);
    if (arePinnedColumnsEqual(normalizedPinnedColumns, activePinnedColumns)) {
      return;
    }

    if (!isPinnedColumnsControlled) {
      reportedPinnedColumnsRef.current = normalizedPinnedColumns;
      setInternalPinnedColumns(normalizedPinnedColumns);
    }

    onPinnedColumnsChange?.(normalizedPinnedColumns);
  };

  const handlePinColumn = (columnId: DataTableColumnId, side: DataTablePinSide) => {
    const left = activePinnedColumns.left.filter((id) => id !== columnId);
    const right = activePinnedColumns.right.filter((id) => id !== columnId);

    if (side === 'left') {
      left.push(columnId);
    } else {
      right.push(columnId);
    }

    commitPinnedColumns({ left, right });
  };

  const handleUnpinColumn = (columnId: DataTableColumnId) => {
    commitPinnedColumns({
      left: activePinnedColumns.left.filter((id) => id !== columnId),
      right: activePinnedColumns.right.filter((id) => id !== columnId)
    });
  };

  const commitColumnSizes = (nextColumnSizes: DataTableV2ColumnSizeState) => {
    const normalizedSizes = normalizeColumnSizes(
      nextColumnSizes,
      allColumnIds,
      normalizedMinColumnWidth,
      normalizedMaxColumnWidth
    );
    if (areColumnSizesEqual(normalizedSizes, activeColumnSizes)) {
      return;
    }

    if (!isColumnSizesControlled) {
      reportedColumnSizesRef.current = normalizedSizes;
      setInternalColumnSizes(normalizedSizes);
    }

    onColumnSizesChange?.(normalizedSizes);
  };

  const getResolvedColumnWidth = (columnId: DataTableColumnId) => {
    const widthFromMap = resolvedColumnWidths.get(columnId);
    if (typeof widthFromMap === 'number' && Number.isFinite(widthFromMap)) {
      return widthFromMap;
    }

    const column = columnByIdMap.get(columnId);
    if (!column) {
      return normalizedMinColumnWidth;
    }

    return resolveColumnWidthPx(column);
  };

  const resizeColumnByDelta = (columnId: DataTableColumnId, delta: number) => {
    const currentWidth = getResolvedColumnWidth(columnId);
    const nextWidth = clamp(currentWidth + delta, normalizedMinColumnWidth, normalizedMaxColumnWidth);
    commitColumnSizes({
      ...activeColumnSizes,
      [columnId]: nextWidth
    });
  };

  const handleResizeKeyDown = (event: KeyboardEvent<HTMLButtonElement>, columnId: DataTableColumnId) => {
    const regularStep = event.shiftKey ? RESIZE_KEYBOARD_STEP_LARGE_PX : RESIZE_KEYBOARD_STEP_PX;
    // The handle is at the inline end: moving along the text widens the column (left arrow in RTL).
    const inlineSign = getInlineDirectionSign(resolveInlineDirection(event.currentTarget));

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      event.stopPropagation();
      resizeColumnByDelta(columnId, -regularStep * inlineSign);
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation();
      resizeColumnByDelta(columnId, regularStep * inlineSign);
      return;
    }

    if (event.key === 'Home') {
      event.preventDefault();
      event.stopPropagation();
      commitColumnSizes({
        ...activeColumnSizes,
        [columnId]: normalizedMinColumnWidth
      });
      return;
    }

    if (event.key === 'End') {
      event.preventDefault();
      event.stopPropagation();
      commitColumnSizes({
        ...activeColumnSizes,
        [columnId]: normalizedMaxColumnWidth
      });
    }
  };

  const stopResizeTracking = useCallback(() => {
    if (typeof window !== 'undefined') {
      if (resizePointerMoveListenerRef.current) {
        window.removeEventListener('pointermove', resizePointerMoveListenerRef.current);
      }
      if (resizePointerUpListenerRef.current) {
        window.removeEventListener('pointerup', resizePointerUpListenerRef.current);
      }
    }

    resizePointerMoveListenerRef.current = null;
    resizePointerUpListenerRef.current = null;
    activeResizeRef.current = null;
  }, []);

  const handleResizePointerDown = (
    event: ReactPointerEvent<HTMLButtonElement>,
    columnId: DataTableColumnId
  ) => {
    if (event.button !== 0) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    activeResizeRef.current = {
      columnId,
      startX: event.clientX,
      startWidth: getResolvedColumnWidth(columnId),
      direction: resolveInlineDirection(event.currentTarget)
    };

    if (typeof window !== 'undefined') {
      const handlePointerMove = (nextEvent: PointerEvent) => {
        const activeResize = activeResizeRef.current;
        if (!activeResize) {
          return;
        }

        const delta = (nextEvent.clientX - activeResize.startX) * getInlineDirectionSign(activeResize.direction);
        const nextWidth = clamp(activeResize.startWidth + delta, normalizedMinColumnWidth, normalizedMaxColumnWidth);
        commitColumnSizes({
          ...activeColumnSizes,
          [activeResize.columnId]: nextWidth
        });
      };

      const handlePointerUp = () => {
        stopResizeTracking();
      };

      resizePointerMoveListenerRef.current = handlePointerMove;
      resizePointerUpListenerRef.current = handlePointerUp;

      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    }
  };

  const handleRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, row: T, index: number) => {
    // Keys pressed on a control inside the row belong to that control.
    if (!onRowClick || event.target !== event.currentTarget) {
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onRowClick(row, index);
    }
  };

  useEffect(() => {
    if (!shouldVirtualizeRows) {
      return;
    }

    const viewport = virtualViewportRef.current;
    if (!viewport) {
      return;
    }

    setVirtualViewportHeight(Math.max(normalizedVirtualRowHeight, viewport.clientHeight));
  }, [normalizedVirtualRowHeight, shouldVirtualizeRows]);

  useEffect(() => {
    if (!shouldVirtualizeRows) {
      return;
    }

    const viewport = virtualViewportRef.current;
    if (!viewport) {
      return;
    }

    const maxScrollTop = Math.max(0, displayRows.length * normalizedVirtualRowHeight - viewport.clientHeight);
    if (viewport.scrollTop > maxScrollTop) {
      viewport.scrollTop = maxScrollTop;
      setVirtualScrollTop(maxScrollTop);
    }
  }, [displayRows.length, normalizedVirtualRowHeight, shouldVirtualizeRows]);

  // Notifies the parent about normalized uncontrolled state (columns or width limits changed).
  useEffect(() => {
    if (isPinnedColumnsControlled || reportedPinnedColumnsRef.current === internalPinnedColumns) {
      return;
    }

    reportedPinnedColumnsRef.current = internalPinnedColumns;
    onPinnedColumnsChange?.(internalPinnedColumns);
  }, [internalPinnedColumns, isPinnedColumnsControlled, onPinnedColumnsChange]);

  useEffect(() => {
    if (isColumnSizesControlled || reportedColumnSizesRef.current === internalColumnSizes) {
      return;
    }

    reportedColumnSizesRef.current = internalColumnSizes;
    onColumnSizesChange?.(internalColumnSizes);
  }, [internalColumnSizes, isColumnSizesControlled, onColumnSizesChange]);

  useEffect(() => {
    return () => {
      stopResizeTracking();
    };
  }, [stopResizeTracking]);

  const getPinnedCellClassName = (columnId: DataTableColumnId, isHeader: boolean) => {
    if (!enableColumnPinning) {
      return undefined;
    }

    const pinnedMeta = pinnedColumnMeta.get(columnId);
    if (!pinnedMeta) {
      return undefined;
    }

    return cn(
      styles.pinnedCell,
      isHeader ? styles.pinnedHeaderCell : styles.pinnedBodyCell,
      pinnedMeta.side === 'left' ? styles.pinnedLeft : styles.pinnedRight
    );
  };

  const getColumnCellStyle = (column: DataTableColumn<T>): CSSProperties | undefined => {
    const hasResizeWidth = enableColumnResize || typeof activeColumnSizes[column.id] === 'number';
    const resolvedWidthPx = getResolvedColumnWidth(column.id);
    const baseStyle: CSSProperties = hasResizeWidth
      ? {
        width: `${resolvedWidthPx}px`,
        minWidth: `${resolvedWidthPx}px`,
        maxWidth: `${resolvedWidthPx}px`
      }
      : column.width ? { width: column.width } : {};

    const pinnedMeta = enableColumnPinning ? pinnedColumnMeta.get(column.id) : undefined;
    if (pinnedMeta) {
      baseStyle.width = hasResizeWidth ? `${resolvedWidthPx}px` : column.width ?? `${resolvedWidthPx}px`;
      baseStyle.minWidth = `${resolvedWidthPx}px`;
      baseStyle.maxWidth = `${resolvedWidthPx}px`;
      if (pinnedMeta.side === 'left') {
        baseStyle.left = `${pinnedMeta.offset}px`;
      } else {
        baseStyle.right = `${pinnedMeta.offset}px`;
      }
    }

    if (Object.keys(baseStyle).length === 0) {
      return undefined;
    }

    return baseStyle;
  };

  const tableNode = (
    <Table striped={striped} stickyHeader={stickyHeader} density={density}>
      <TableHead>
        <TableRow>
          {rowSelection ? (
            <TableHeaderCell className={styles.selectionHeader} align='center'>
              {rowSelection.showSelectAll !== false ? (
                <Checkbox
                  aria-label='Select all rows on page'
                  checked={areAllDisplayRowsSelected ? true : hasSomeDisplayRowsSelected ? 'indeterminate' : false}
                  onCheckedChange={handleSelectAllChange}
                  disabled={loading || selectableDisplayKeys.length === 0}
                  onClick={(event) => event.stopPropagation()}
                  onKeyDown={(event) => event.stopPropagation()}
                />
              ) : null}
            </TableHeaderCell>
          ) : null}

          {orderedVisibleColumns.map((column) => {
            const isSorted = activeSort?.columnId === column.id;
            const direction = isSorted ? activeSort?.direction : undefined;

            return (
              <TableHeaderCell
                key={column.id}
                align={column.align}
                className={getPinnedCellClassName(column.id, true)}
                style={getColumnCellStyle(column)}
                aria-sort={
                  column.sortable
                    ? isSorted
                      ? direction === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                    : undefined
                }
              >
                <div className={cn(styles.headerContent, enableColumnResize && styles.resizableHeader)}>
                  {column.sortable ? (
                    <button
                      type='button'
                      className={cn(styles.sortButton, isSorted && styles.sortButtonActive)}
                      onClick={() => handleSortClick(column.id)}
                    >
                      <span>{column.header}</span>
                      <span className={styles.sortIndicator} aria-hidden>
                        {sortIndicator(isSorted, direction)}
                      </span>
                    </button>
                  ) : (
                    <span>{column.header}</span>
                  )}

                  {enableColumnResize ? (
                    <button
                      type='button'
                      className={styles.resizeHandle}
                      aria-label={`Resize column ${getColumnLabel(column.header, column.id)}`}
                      onPointerDown={(event) => handleResizePointerDown(event, column.id)}
                      onKeyDown={(event) => handleResizeKeyDown(event, column.id)}
                    >
                      <span className={styles.resizeGrip} aria-hidden />
                    </button>
                  ) : null}
                </div>
              </TableHeaderCell>
            );
          })}
        </TableRow>
      </TableHead>

      <TableBody>
        {loading ? (
          <TableRow>
            <TableCell className={styles.stateCell} colSpan={renderedColumnCount}>
              Loading data...
            </TableCell>
          </TableRow>
        ) : null}

        {!loading && displayData.length === 0 ? (
          <TableRow>
            <TableCell className={styles.stateCell} colSpan={renderedColumnCount}>
              {emptyMessage}
            </TableCell>
          </TableRow>
        ) : null}

        {!loading && shouldVirtualizeRows && (virtualWindow?.topSpacerHeight ?? 0) > 0 ? (
          <TableRow aria-hidden='true'>
            <TableCell
              className={styles.virtualSpacerCell}
              colSpan={renderedColumnCount}
              style={{ height: `${virtualWindow?.topSpacerHeight ?? 0}px` }}
            />
          </TableRow>
        ) : null}

        {!loading
          ? visibleDisplayRows.map(({ key, row, rowIndex, disabled }) => {
              const isInteractive = Boolean(onRowClick);
              const isSelected = selectedKeysSet.has(key);

              return (
                <TableRow
                  key={key}
                  data-row-key={key}
                  className={cn(isInteractive && styles.clickableRow, isSelected && styles.selectedRow)}
                  onClick={isInteractive ? () => onRowClick?.(row, rowIndex) : undefined}
                  onKeyDown={(event) => handleRowKeyDown(event, row, rowIndex)}
                  onFocus={isInteractive ? () => handleVirtualRowFocus(key) : undefined}
                  tabIndex={isInteractive ? 0 : undefined}
                >
                  {rowSelection ? (
                    <TableCell className={styles.selectionCell} align='center'>
                      <Checkbox
                        aria-label={`Select row ${key}`}
                        checked={isSelected}
                        disabled={disabled}
                        onCheckedChange={(nextChecked) => handleRowSelectionChange(key, nextChecked)}
                        onClick={(event) => event.stopPropagation()}
                        onKeyDown={(event) => event.stopPropagation()}
                      />
                    </TableCell>
                  ) : null}

                  {orderedVisibleColumns.map((column) => (
                    <TableCell
                      key={column.id}
                      align={column.align}
                      className={getPinnedCellClassName(column.id, false)}
                      style={getColumnCellStyle(column)}
                    >
                      {getCellContent(column, row)}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })
          : null}

        {!loading && shouldVirtualizeRows && (virtualWindow?.bottomSpacerHeight ?? 0) > 0 ? (
          <TableRow aria-hidden='true'>
            <TableCell
              className={styles.virtualSpacerCell}
              colSpan={renderedColumnCount}
              style={{ height: `${virtualWindow?.bottomSpacerHeight ?? 0}px` }}
            />
          </TableRow>
        ) : null}
      </TableBody>
    </Table>
  );

  return (
    <div ref={ref} className={cn(styles.root, className)} {...props}>
      {rowSelection && selectedCount > 0 ? (
        <div className={styles.bulkActions} role='status' aria-live='polite'>
          <span className={styles.bulkMeta}>
            {selectedCount} selected
          </span>
          <div className={styles.bulkControls}>
            {rowSelection.renderBulkActions?.(rowSelectionContext)}
            <Button size='sm' variant='ghost' onClick={clearSelection}>
              Clear selection
            </Button>
          </div>
        </div>
      ) : null}

      {columnVisibility || enableColumnPinning ? (
        <div className={styles.tableHeader}>
          <div className={styles.tableHeaderControls}>
            {enableColumnPinning ? (
              <Popover>
                <PopoverTrigger asChild>
                  <Button type='button' variant='secondary' size='sm'>
                    Pin columns
                  </Button>
                </PopoverTrigger>
                <PopoverPortal>
                  <PopoverContent className={styles.pinningPopover} align='end' aria-label='Column pinning controls'>
                    <fieldset className={styles.columnsFieldset}>
                      <legend className={styles.pinningLegend}>Column pinning</legend>
                      <div className={styles.pinningList}>
                        {orderedVisibleColumns.map((column) => {
                          const pinSide = getColumnPinSide(column.id);
                          const label = getColumnLabel(column.header, column.id);

                          return (
                            <div key={column.id} className={styles.pinningRow}>
                              <div className={styles.pinningRowHeader}>
                                <span className={styles.pinningLabel}>{column.header}</span>
                                <span className={styles.pinningState}>{getColumnPinStateLabel(pinSide)}</span>
                              </div>
                              <div className={styles.pinningActions}>
                                <Button
                                  type='button'
                                  size='sm'
                                  variant='secondary'
                                  disabled={pinSide === 'left'}
                                  onClick={() => handlePinColumn(column.id, 'left')}
                                  aria-label={`Pin column ${label} left`}
                                >
                                  Pin left
                                </Button>
                                <Button
                                  type='button'
                                  size='sm'
                                  variant='secondary'
                                  disabled={pinSide === 'right'}
                                  onClick={() => handlePinColumn(column.id, 'right')}
                                  aria-label={`Pin column ${label} right`}
                                >
                                  Pin right
                                </Button>
                                <Button
                                  type='button'
                                  size='sm'
                                  variant='ghost'
                                  disabled={pinSide === 'none'}
                                  onClick={() => handleUnpinColumn(column.id)}
                                  aria-label={`Unpin column ${label}`}
                                >
                                  Unpin
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </fieldset>
                  </PopoverContent>
                </PopoverPortal>
              </Popover>
            ) : null}

            {columnVisibility ? (
              <Popover>
                <PopoverTrigger asChild>
                  <Button type='button' variant='secondary' size='sm'>
                    Columns
                  </Button>
                </PopoverTrigger>
                <PopoverPortal>
                  <PopoverContent className={styles.columnsPopover} align='end' aria-label='Column visibility controls'>
                    <fieldset className={styles.columnsFieldset}>
                      <legend className={styles.columnsLegend}>Visible columns</legend>
                      {columns.map((column) => {
                        const checked = activeVisibleColumnIds.includes(column.id);
                        const isNonHideable = nonHideableColumnIds.has(column.id);
                        const isLastVisibleColumn = activeVisibleColumnIds.length === 1 && checked;
                        const isDisabled = isNonHideable || isLastVisibleColumn;
                        const label = getColumnLabel(column.header, column.id);

                        return (
                          <label key={column.id} className={styles.columnOption}>
                            <Checkbox
                              checked={checked}
                              disabled={isDisabled}
                              onCheckedChange={(nextChecked) =>
                                handleColumnVisibilityChange(column.id, nextChecked)
                              }
                              aria-label={`Toggle column ${label}`}
                            />
                            <span>{column.header}</span>
                          </label>
                        );
                      })}
                    </fieldset>
                  </PopoverContent>
                </PopoverPortal>
              </Popover>
            ) : null}
          </div>
        </div>
      ) : null}

      {shouldVirtualizeRows ? (
        <div
          ref={virtualViewportRef}
          className={styles.virtualViewport}
          aria-label='DataTable virtualized viewport'
          onScroll={handleVirtualViewportScroll}
        >
          {tableNode}
        </div>
      ) : (
        tableNode
      )}

      {showPagination ? (
        <Pagination
          totalItems={resolvedTotalItems}
          page={currentPage}
          onPageChange={handlePageChange}
          pageSize={activePageSize}
          onPageSizeChange={handlePageSizeChange}
          pageSizeOptions={pageSizeOptions}
          showPageSizeSelector={showPageSizeSelector}
        />
      ) : null}
    </div>
  );
}

type DataTableV2Component = <T extends object>(
  props: DataTableV2Props<T> & RefAttributes<HTMLDivElement>
) => ReactElement;

const DataTableV2Base = forwardRef(DataTableInner);
DataTableV2Base.displayName = 'DataTableV2';

/**
 * `DataTableV2` is a `DataTable` with column pinning, column resizing and row virtualization.
 *
 * ## Features
 * - Client or server sorting and pagination, row selection, column visibility
 * - Pinned columns on both sides
 * - Resizing with a pointer or the keyboard (arrows, Shift, Home, End), RTL aware
 * - Virtualized rows for large pages
 *
 * ## Examples
 * ```tsx
 * <DataTableV2
 *   data={users}
 *   rowKey='id'
 *   columns={[
 *     { id: 'name', header: 'Name', accessor: 'name', width: 200 },
 *     { id: 'age', header: 'Age', accessor: 'age', sortable: true }
 *   ]}
 *   enableColumnPinning
 *   enableColumnResize
 *   defaultPinnedColumns={{ left: ['name'], right: [] }}
 * />
 * ```
 *
 * ### Props
 * - `data` - Rows. In server mode, the rows of the current page.
 * - `columns` - Column definitions.
 * - `rowKey` - Property name or function that gives a unique key of a row.
 * - `loading` - Shows a loading row instead of data.
 * - `emptyMessage` - Shown when there are no rows.
 * - `striped` - Alternating row background.
 * - `stickyHeader` - Sticky header.
 * - `density` - Row height.
 * - `page` - Current page, from 1, when controlled.
 * - `defaultPage` - Initial page.
 * - `onPageChange` - Called with the new page.
 * - `pageSize` - Rows per page when controlled.
 * - `defaultPageSize` - Initial page size.
 * - `onPageSizeChange` - Called with the new page size.
 * - `pageSizeOptions` - Choices of the page size select.
 * - `showPagination` - Shows pagination. Without it client mode renders all rows.
 * - `showPageSizeSelector` - Shows the page size select.
 * - `sort` - Sorting when controlled.
 * - `defaultSort` - Initial sorting.
 * - `onSortChange` - Called with the new sorting, or `undefined` when it is removed.
 * - `onRowClick` - Makes rows clickable. Stop propagation in interactive cells.
 * - `rowSelection` - Enables row checkboxes and bulk actions.
 * - `columnVisibility` - Enables the "Columns" menu.
 * - `persistStateKey` - `localStorage` key for sort, page, page size and visible columns. Pinning and widths are not saved.
 * - `processingMode` - `'client'` (default) or `'server'`
 * - `totalItems` - Total rows, required in server mode
 * - `enableColumnPinning` - Shows the "Pin columns" menu and applies pinning.
 * - `pinnedColumns` - Pinned columns when controlled.
 * - `defaultPinnedColumns` - Initially pinned columns.
 * - `onPinnedColumnsChange` - Called with the new pinning.
 * - `enableColumnResize` - Shows resize handles for pointer and keyboard.
 * - `columnSizes` - Widths when controlled.
 * - `defaultColumnSizes` - Initial widths.
 * - `onColumnSizesChange` - Called with the new widths.
 * - `minColumnWidth` - Smallest width in px, at least 48.
 * - `maxColumnWidth` - Largest width in px.
 * - `enableVirtualization` - Renders only the rows near the visible area.
 * - `rowHeight` - Height of every row in px, at least 24. All rows must have this height.
 * - `overscan` - Extra rows rendered above and below.
 * - Other `<div>` attributes
 *
 * ### Returns
 * - A `<div>` with the toolbar, table and pagination; `ref` points to the `<div>`
 *
 * In server mode selection is kept between pages. Virtualization works within the current page, so raise `pageSize` or hide pagination for long lists.
 */
export const DataTableV2 = DataTableV2Base as DataTableV2Component;
