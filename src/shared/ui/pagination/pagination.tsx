import { forwardRef, useId, useMemo, useState, type HTMLAttributes } from 'react';
import { Button } from '../button';
import { cn } from '../../lib/cn/cn';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectViewport } from '../primitives/select';
import styles from './pagination.module.scss';

type PaginationItem = number | 'ellipsis-left' | 'ellipsis-right';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, index) => start + index);

const buildPageItems = (page: number, totalPages: number, siblingCount: number): PaginationItem[] => {
  const totalPageNumbers = siblingCount * 2 + 5;

  if (totalPages <= totalPageNumbers) {
    return range(1, totalPages);
  }

  const leftSiblingIndex = Math.max(page - siblingCount, 1);
  const rightSiblingIndex = Math.min(page + siblingCount, totalPages);

  const shouldShowLeftEllipsis = leftSiblingIndex > 2;
  const shouldShowRightEllipsis = rightSiblingIndex < totalPages - 1;

  if (!shouldShowLeftEllipsis && shouldShowRightEllipsis) {
    const leftRange = range(1, 3 + siblingCount * 2);
    return [...leftRange, 'ellipsis-right', totalPages];
  }

  if (shouldShowLeftEllipsis && !shouldShowRightEllipsis) {
    const rightRange = range(totalPages - (2 + siblingCount * 2), totalPages);
    return [1, 'ellipsis-left', ...rightRange];
  }

  const middleRange = range(leftSiblingIndex, rightSiblingIndex);
  return [1, 'ellipsis-left', ...middleRange, 'ellipsis-right', totalPages];
};

/**
 * Interface texts of a {@link Pagination}.
 *
 * ### Props
 * - `previous` - Text of the previous button.
 * - `next` - Text of the next button.
 * - `rows` - Label of the page size select.
 * - `summary` - Builds the summary line, so each language can order the words.
 */
export interface PaginationLabels {
  /**
   * Text of the previous button.
   * @default 'Prev'
   */
  previous: string;
  /**
   * Text of the next button.
   * @default 'Next'
   */
  next: string;
  /**
   * Label of the page size select.
   * @default 'Rows'
   */
  rows: string;
  /**
   * Builds the summary line, so each language can order the words.
   */
  summary: (range: { from: number; to: number; total: number }) => string;
}

const defaultLabels: PaginationLabels = {
  previous: 'Prev',
  next: 'Next',
  rows: 'Rows',
  summary: ({ from, to, total }) => `Showing ${from}-${to} of ${total}`
};

/**
 * Props of {@link Pagination}.
 *
 * ### Props
 * - `totalItems` - Number of items in the whole list (`number`, required).
 * - `page` - Current page, from 1, when controlled.
 * - `defaultPage` - Initial page when uncontrolled.
 * - `onPageChange` - Called with the new page.
 * - `pageSize` - Items per page when controlled.
 * - `defaultPageSize` - Initial page size when uncontrolled.
 * - `onPageSizeChange` - Called with the new page size.
 * - `pageSizeOptions` - Choices of the page size select.
 * - `showPageSizeSelector` - Shows the page size select.
 * - `navigationLabel` - Accessible name of the `<nav>`; make it unique when a page has several.
 * - `labels` - Interface texts; missing ones stay English.
 * - `showSummary` - Shows the summary line.
 * - `siblingCount` - Page numbers shown on each side of the current one.
 * - `disabled` - Disables all controls.
 * - Other attributes of the wrapper `<div>`
 */
export interface PaginationProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Number of items in the whole list (`number`, required).
   */
  totalItems: number;
  /**
   * Current page, from 1, when controlled.
   */
  page?: number;
  /**
   * Initial page when uncontrolled.
   * @default 1
   */
  defaultPage?: number;
  /**
   * Called with the new page.
   */
  onPageChange?: (page: number) => void;
  /**
   * Items per page when controlled.
   */
  pageSize?: number;
  /**
   * Initial page size when uncontrolled.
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
   * Shows the page size select.
   * @default true
   */
  showPageSizeSelector?: boolean;
  /** Accessible name of the <nav>; make it unique when several paginations share a page. */
  /**
   * Accessible name of the `<nav>`; make it unique when a page has several.
   * @default 'Pagination'
   */
  navigationLabel?: string;
  /**
   * Interface texts; missing ones stay English.
   */
  labels?: Partial<PaginationLabels>;
  /**
   * Shows the summary line.
   * @default true
   */
  showSummary?: boolean;
  /**
   * Page numbers shown on each side of the current one.
   * @default 1
   */
  siblingCount?: number;
  /**
   * Disables all controls.
   * @default false
   */
  disabled?: boolean;
}

/**
 * `Pagination` switches between pages of a long list.
 *
 * ## Features
 * - Page numbers with ellipses and previous and next buttons
 * - Page size select and summary line
 * - Controlled or uncontrolled page and page size
 *
 * ## Examples
 * ```tsx
 * <Pagination totalItems={240} page={page} onPageChange={setPage} />
 * ```
 *
 * ### Props
 * - `totalItems` - Number of items in the whole list (`number`, required).
 * - `page` - Current page, from 1, when controlled.
 * - `defaultPage` - Initial page when uncontrolled.
 * - `onPageChange` - Called with the new page.
 * - `pageSize` - Items per page when controlled.
 * - `defaultPageSize` - Initial page size when uncontrolled.
 * - `onPageSizeChange` - Called with the new page size.
 * - `pageSizeOptions` - Choices of the page size select.
 * - `showPageSizeSelector` - Shows the page size select.
 * - `navigationLabel` - Accessible name of the `<nav>`; make it unique when a page has several.
 * - `labels` - Interface texts; missing ones stay English.
 * - `showSummary` - Shows the summary line.
 * - `siblingCount` - Page numbers shown on each side of the current one.
 * - `disabled` - Disables all controls.
 * - Other attributes of the wrapper `<div>`
 *
 * ### Returns
 * - A `<div>` with the summary, a `<nav>` and the page size select; `ref` points to the `<div>`
 */
export const Pagination = forwardRef<HTMLDivElement, PaginationProps>((rawProps, ref) => {
  const {
    className,
    totalItems,
    page,
    defaultPage = 1,
    onPageChange,
    pageSize,
    defaultPageSize = 10,
    onPageSizeChange,
    pageSizeOptions = [10, 20, 50],
    showPageSizeSelector = true,
    navigationLabel = 'Pagination',
    labels: labelOverrides,
    showSummary = true,
    siblingCount = 1,
    disabled = false,
    ...props
  } = rawProps;

  const labels = { ...defaultLabels, ...labelOverrides };
  const pageSizeLabelId = useId();
  const isPageControlled = Object.prototype.hasOwnProperty.call(rawProps, 'page');
  const isPageSizeControlled = Object.prototype.hasOwnProperty.call(rawProps, 'pageSize');

  const [internalPage, setInternalPage] = useState(defaultPage);
  const [internalPageSize, setInternalPageSize] = useState(defaultPageSize);

  const resolvedTotalItems = Math.max(0, totalItems);
  const activePageSize = Math.max(1, isPageSizeControlled ? pageSize ?? defaultPageSize : internalPageSize);
  const totalPages = Math.max(1, Math.ceil(resolvedTotalItems / activePageSize));

  const unsafePage = isPageControlled ? page ?? defaultPage : internalPage;
  const currentPage = clamp(unsafePage, 1, totalPages);

  const setPage = (nextPage: number) => {
    const normalizedPage = clamp(nextPage, 1, totalPages);
    if (!isPageControlled) {
      setInternalPage(normalizedPage);
    }
    onPageChange?.(normalizedPage);
  };

  const setPageSize = (nextPageSize: number) => {
    const normalizedPageSize = Math.max(1, nextPageSize);

    if (!isPageSizeControlled) {
      setInternalPageSize(normalizedPageSize);
    }

    onPageSizeChange?.(normalizedPageSize);

    const nextTotalPages = Math.max(1, Math.ceil(resolvedTotalItems / normalizedPageSize));
    const nextPage = clamp(currentPage, 1, nextTotalPages);

    if (!isPageControlled) {
      setInternalPage(nextPage);
    }

    // Report the page only if the new size actually moved it.
    if (nextPage !== currentPage) {
      onPageChange?.(nextPage);
    }
  };

  // The active size is always in the list, e.g. defaultPageSize=25 with options 10/20/50.
  const pageSizeChoices = pageSizeOptions.includes(activePageSize)
    ? pageSizeOptions
    : [...pageSizeOptions, activePageSize].sort((a, b) => a - b);

  const from = resolvedTotalItems === 0 ? 0 : (currentPage - 1) * activePageSize + 1;
  const to = resolvedTotalItems === 0 ? 0 : Math.min(resolvedTotalItems, currentPage * activePageSize);

  const pageItems = useMemo(
    () => buildPageItems(currentPage, totalPages, Math.max(0, siblingCount)),
    [currentPage, siblingCount, totalPages]
  );

  return (
    <div ref={ref} className={cn(styles.root, className)} {...props}>
      {showSummary ? (
        <p className={styles.summary}>
          {labels.summary({ from, to, total: resolvedTotalItems })}
        </p>
      ) : null}

      <nav className={styles.navigation} aria-label={navigationLabel}>
        <Button
          type='button'
          variant='secondary'
          size='sm'
          onClick={() => setPage(currentPage - 1)}
          disabled={disabled || currentPage <= 1}
        >
          {labels.previous}
        </Button>

        <ul className={styles.pages} role='list'>
          {pageItems.map((item, index) => {
            if (typeof item !== 'number') {
              return (
                <li key={`${item}-${index}`} className={styles.ellipsis} aria-hidden>
                  ...
                </li>
              );
            }

            const isActive = item === currentPage;
            return (
              <li key={item}>
                <Button
                  type='button'
                  variant={isActive ? 'primary' : 'secondary'}
                  size='sm'
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setPage(item)}
                  disabled={disabled}
                  className={styles.pageButton}
                >
                  {item}
                </Button>
              </li>
            );
          })}
        </ul>

        <Button
          type='button'
          variant='secondary'
          size='sm'
          onClick={() => setPage(currentPage + 1)}
          disabled={disabled || currentPage >= totalPages}
        >
          {labels.next}
        </Button>
      </nav>

      {showPageSizeSelector ? (
        <div className={styles.pageSizeLabel}>
          <span id={pageSizeLabelId}>{labels.rows}</span>
          <Select
            value={String(activePageSize)}
            onValueChange={(value) => setPageSize(Number(value))}
            disabled={disabled}
          >
            <SelectTrigger aria-labelledby={pageSizeLabelId} className={styles.pageSizeTrigger}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectViewport>
                {pageSizeChoices.map((option) => (
                  <SelectItem key={option} value={String(option)}>
                    {option}
                  </SelectItem>
                ))}
              </SelectViewport>
            </SelectContent>
          </Select>
        </div>
      ) : null}
    </div>
  );
});

Pagination.displayName = 'Pagination';
