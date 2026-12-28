import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ForwardedRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type RefAttributes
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
import { useRestorePersistedState } from '../../lib/persisted-state/use-restore-persisted-state';
import styles from './data-table.module.scss';

type SortDirection = 'asc' | 'desc';
type SortValue = string | number | boolean | Date | null | undefined;
type SortAccessor<T> = keyof T | ((row: T) => SortValue);

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Current sorting of a {@link DataTable}.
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
/** Id of a {@link DataTableColumn}. */
export type DataTableColumnId = string;

/**
 * Column visibility settings of a {@link DataTable}.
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
 * Row selection settings of a {@link DataTable}.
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
 * One column of a {@link DataTable}.
 *
 * ### Props
 * - `id` - Unique id of the column.
 * - `header` - Header content.
 * - `accessor` - Property name or function that gives the cell content.
 * - `cell` - Custom cell renderer; takes priority over `accessor`.
 * - `sortable` - Lets the user sort by this column.
 * - `sortAccessor` - Value used for sorting. Set it when the cell content is not plain text or a number.
 * - `align` - Alignment of the header and cells.
 * - `width` - Width of the column.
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
   * Width of the column.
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
   * Accessible name of the pagination `<nav>`; make it unique when a page has several tables.
   */
  paginationLabel?: string;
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
   * `localStorage` key for sort, page, page size and visible columns.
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
 * Props of {@link DataTable}.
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
 * - `paginationLabel` - Accessible name of the pagination `<nav>`; make it unique when a page has several tables.
 * - `sort` - Sorting when controlled.
 * - `defaultSort` - Initial sorting.
 * - `onSortChange` - Called with the new sorting, or `undefined` when it is removed.
 * - `onRowClick` - Makes rows clickable. Stop propagation in interactive cells.
 * - `rowSelection` - Enables row checkboxes and bulk actions.
 * - `columnVisibility` - Enables the "Columns" menu.
 * - `persistStateKey` - `localStorage` key for sort, page, page size and visible columns.
 * - `processingMode` - `'client'` (default) or `'server'`
 * - `totalItems` - Total rows, required in server mode
 * - Other `<div>` attributes
 */
export type DataTableProps<T extends object> = DataTableCommonProps<T> &
  (DataTableClientModeProps | DataTableServerModeProps);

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

type DataTablePersistedState = {
  version: 'v1';
  sort?: DataTableSortState;
  page?: number;
  pageSize?: number;
  visibleColumnIds?: DataTableColumnId[];
};

function DataTableInner<T extends object>(
  rawProps: DataTableProps<T>,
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
    paginationLabel,
    processingMode = 'client',
    totalItems,
    sort,
    defaultSort,
    onSortChange,
    onRowClick,
    rowSelection,
    columnVisibility,
    persistStateKey,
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
  const isServerMode = processingMode === 'server';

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

  const renderedColumnCount = visibleColumns.length + (rowSelection ? 1 : 0);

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

      {columnVisibility ? (
        <div className={styles.tableHeader}>
          <Popover>
            <PopoverTrigger asChild>
              <Button type='button' variant='secondary' size='sm'>
                Columns
              </Button>
            </PopoverTrigger>
            <PopoverPortal>
              <PopoverContent className={styles.columnsPopover} align='end'>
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
        </div>
      ) : null}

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

            {visibleColumns.map((column) => {
              const isSorted = activeSort?.columnId === column.id;
              const direction = isSorted ? activeSort?.direction : undefined;

              return (
                <TableHeaderCell
                  key={column.id}
                  align={column.align}
                  style={column.width ? { width: column.width } : undefined}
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
                    column.header
                  )}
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

          {!loading
            ? displayRows.map(({ key, row, rowIndex, disabled }) => {
                const isInteractive = Boolean(onRowClick);
                const isSelected = selectedKeysSet.has(key);

                return (
                  <TableRow
                    key={key}
                    className={cn(isInteractive && styles.clickableRow, isSelected && styles.selectedRow)}
                    onClick={isInteractive ? () => onRowClick?.(row, rowIndex) : undefined}
                    onKeyDown={(event) => handleRowKeyDown(event, row, rowIndex)}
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

                    {visibleColumns.map((column) => (
                      <TableCell key={column.id} align={column.align}>
                        {getCellContent(column, row)}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })
            : null}
        </TableBody>
      </Table>

      {showPagination ? (
        <Pagination
          totalItems={resolvedTotalItems}
          page={currentPage}
          onPageChange={handlePageChange}
          pageSize={activePageSize}
          onPageSizeChange={handlePageSizeChange}
          pageSizeOptions={pageSizeOptions}
          showPageSizeSelector={showPageSizeSelector}
          navigationLabel={paginationLabel}
        />
      ) : null}
    </div>
  );
}

type DataTableComponent = <T extends object>(
  props: DataTableProps<T> & RefAttributes<HTMLDivElement>
) => ReactElement;

const DataTableBase = forwardRef(DataTableInner);
DataTableBase.displayName = 'DataTable';

/**
 * `DataTable` renders rows from column definitions with sorting, pagination and selection.
 *
 * ## Features
 * - Client or server processing
 * - Sorting by header click: ascending, descending, none
 * - Row selection with bulk actions, column visibility, state persistence
 *
 * ## Examples
 * ```tsx
 * <DataTable
 *   data={users}
 *   rowKey='id'
 *   columns={[
 *     { id: 'name', header: 'Name', accessor: 'name', sortable: true },
 *     { id: 'age', header: 'Age', accessor: 'age', align: 'right' }
 *   ]}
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
 * - `paginationLabel` - Accessible name of the pagination `<nav>`; make it unique when a page has several tables.
 * - `sort` - Sorting when controlled.
 * - `defaultSort` - Initial sorting.
 * - `onSortChange` - Called with the new sorting, or `undefined` when it is removed.
 * - `onRowClick` - Makes rows clickable. Stop propagation in interactive cells.
 * - `rowSelection` - Enables row checkboxes and bulk actions.
 * - `columnVisibility` - Enables the "Columns" menu.
 * - `persistStateKey` - `localStorage` key for sort, page, page size and visible columns.
 * - `processingMode` - `'client'` (default) or `'server'`
 * - `totalItems` - Total rows, required in server mode
 * - Other `<div>` attributes
 *
 * ### Returns
 * - A `<div>` with the table and pagination; `ref` points to the `<div>`
 *
 * In server mode selection is kept between pages; `selectedRows` holds the rows that were loaded when selected.
 */
export const DataTable = DataTableBase as DataTableComponent;
