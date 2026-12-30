import { forwardRef, type HTMLAttributes, type TableHTMLAttributes, type ThHTMLAttributes, type TdHTMLAttributes } from 'react';
import { cn } from '../../lib/cn/cn';
import styles from './table.module.scss';

/** Row height of a {@link Table}. */
export type TableDensity = 'comfortable' | 'compact';
/** Horizontal alignment of a table cell. */
export type TableAlign = 'left' | 'center' | 'right';

const alignClassMap: Record<TableAlign, string> = {
  left: styles.alignLeft,
  center: styles.alignCenter,
  right: styles.alignRight
};

/**
 * Props of {@link Table}.
 *
 * ### Props
 * - `containerClassName` - Class of the scrolling wrapper `<div>`.
 * - `striped` - Alternating row background.
 * - `stickyHeader` - Keeps the header visible while the wrapper scrolls.
 * - `density` - Row height: `'comfortable'` or `'compact'`.
 * - Native `<table>` attributes
 */
export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  /**
   * Class of the scrolling wrapper `<div>`.
   */
  containerClassName?: string;
  /**
   * Alternating row background.
   * @default false
   */
  striped?: boolean;
  /**
   * Keeps the header visible while the wrapper scrolls.
   * @default false
   */
  stickyHeader?: boolean;
  /**
   * Row height: `'comfortable'` or `'compact'`.
   * @default 'comfortable'
   */
  density?: TableDensity;
}

/**
 * Props of {@link TableHeaderCell}.
 *
 * ### Props
 * - `align` - Horizontal alignment: `'left'`, `'center'` or `'right'`.
 * - Native `<th>` attributes
 */
export interface TableHeaderCellProps extends ThHTMLAttributes<HTMLTableCellElement> {
  /**
   * Horizontal alignment: `'left'`, `'center'` or `'right'`.
   * @default 'left'
   */
  align?: TableAlign;
}

/**
 * Props of {@link TableCell}.
 *
 * ### Props
 * - `align` - Horizontal alignment: `'left'`, `'center'` or `'right'`.
 * - Native `<td>` attributes
 */
export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  /**
   * Horizontal alignment: `'left'`, `'center'` or `'right'`.
   * @default 'left'
   */
  align?: TableAlign;
}

/**
 * `Table` is a styled HTML table inside a horizontally scrolling wrapper. For sorting and pagination use `DataTable`.
 *
 * ## Features
 * - Striped, compact and sticky header options
 * - Parts that map to native table elements
 *
 * ## Examples
 * ```tsx
 * <Table striped>
 *   <TableHead>
 *     <TableRow>
 *       <TableHeaderCell>Name</TableHeaderCell>
 *       <TableHeaderCell align='right'>Age</TableHeaderCell>
 *     </TableRow>
 *   </TableHead>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell>Sem</TableCell>
 *       <TableCell align='right'>30</TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 * ```
 *
 * ### Props
 * - `containerClassName` - Class of the scrolling wrapper `<div>`.
 * - `striped` - Alternating row background.
 * - `stickyHeader` - Keeps the header visible while the wrapper scrolls.
 * - `density` - Row height: `'comfortable'` or `'compact'`.
 * - Native `<table>` attributes
 *
 * ### Returns
 * - A `<div>` with a `<table>`; `ref` points to the `<table>`
 */
export const Table = forwardRef<HTMLTableElement, TableProps>(
  (
    {
      className,
      containerClassName,
      striped = false,
      stickyHeader = false,
      density = 'comfortable',
      ...props
    },
    ref
  ) => (
    <div
      className={cn(
        styles.container,
        striped && styles.striped,
        stickyHeader && styles.stickyHeader,
        density === 'compact' && styles.compact,
        containerClassName
      )}
    >
      <table ref={ref} className={cn(styles.table, className)} {...props} />
    </div>
  )
);

/**
 * `TableHead` is the header section of a `Table`.
 *
 * ## Features
 * - Styled to match the table
 * - Use it inside `Table`
 *
 * ## Examples
 * ```tsx
 * <Table striped>
 *   <TableHead>
 *     <TableRow>
 *       <TableHeaderCell>Name</TableHeaderCell>
 *       <TableHeaderCell align='right'>Age</TableHeaderCell>
 *     </TableRow>
 *   </TableHead>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell>Sem</TableCell>
 *       <TableCell align='right'>30</TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 * ```
 *
 * ### Props
 * - Native `<thead>` attributes
 *
 * ### Returns
 * - A `<thead>`; `ref` points to it
 */
export const TableHead = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <thead ref={ref} className={cn(styles.head, className)} {...props} />
);

/**
 * `TableBody` is the body section of a `Table`.
 *
 * ## Features
 * - Styled to match the table
 * - Use it inside `Table`
 *
 * ## Examples
 * ```tsx
 * <Table striped>
 *   <TableHead>
 *     <TableRow>
 *       <TableHeaderCell>Name</TableHeaderCell>
 *       <TableHeaderCell align='right'>Age</TableHeaderCell>
 *     </TableRow>
 *   </TableHead>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell>Sem</TableCell>
 *       <TableCell align='right'>30</TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 * ```
 *
 * ### Props
 * - Native `<tbody>` attributes
 *
 * ### Returns
 * - A `<tbody>`; `ref` points to it
 */
export const TableBody = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <tbody ref={ref} className={cn(styles.body, className)} {...props} />
);

/**
 * `TableRow` is one row of a `Table`.
 *
 * ## Features
 * - Styled to match the table
 * - Use it inside `Table`
 *
 * ## Examples
 * ```tsx
 * <Table striped>
 *   <TableHead>
 *     <TableRow>
 *       <TableHeaderCell>Name</TableHeaderCell>
 *       <TableHeaderCell align='right'>Age</TableHeaderCell>
 *     </TableRow>
 *   </TableHead>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell>Sem</TableCell>
 *       <TableCell align='right'>30</TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 * ```
 *
 * ### Props
 * - Native `<tr>` attributes
 *
 * ### Returns
 * - A `<tr>`; `ref` points to it
 */
export const TableRow = forwardRef<HTMLTableRowElement, HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => <tr ref={ref} className={cn(styles.row, className)} {...props} />
);

/**
 * `TableHeaderCell` is a column or row heading.
 *
 * ## Features
 * - Styled to match the table
 * - Use it inside `Table`
 *
 * ## Examples
 * ```tsx
 * <Table striped>
 *   <TableHead>
 *     <TableRow>
 *       <TableHeaderCell>Name</TableHeaderCell>
 *       <TableHeaderCell align='right'>Age</TableHeaderCell>
 *     </TableRow>
 *   </TableHead>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell>Sem</TableCell>
 *       <TableCell align='right'>30</TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 * ```
 *
 * ### Props
 * - `align` - Horizontal alignment: `'left'`, `'center'` or `'right'`.
 * - Native `<th>` attributes
 *
 * ### Returns
 * - A `<th>`; `ref` points to it
 */
export const TableHeaderCell = forwardRef<HTMLTableCellElement, TableHeaderCellProps>(
  ({ className, align = 'left', ...props }, ref) => (
    <th ref={ref} className={cn(styles.headerCell, alignClassMap[align], className)} {...props} />
  )
);

/**
 * `TableCell` is a data cell.
 *
 * ## Features
 * - Styled to match the table
 * - Use it inside `Table`
 *
 * ## Examples
 * ```tsx
 * <Table striped>
 *   <TableHead>
 *     <TableRow>
 *       <TableHeaderCell>Name</TableHeaderCell>
 *       <TableHeaderCell align='right'>Age</TableHeaderCell>
 *     </TableRow>
 *   </TableHead>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell>Sem</TableCell>
 *       <TableCell align='right'>30</TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 * ```
 *
 * ### Props
 * - `align` - Horizontal alignment: `'left'`, `'center'` or `'right'`.
 * - Native `<td>` attributes
 *
 * ### Returns
 * - A `<td>`; `ref` points to it
 */
export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, align = 'left', ...props }, ref) => (
    <td ref={ref} className={cn(styles.cell, alignClassMap[align], className)} {...props} />
  )
);

Table.displayName = 'Table';
TableHead.displayName = 'TableHead';
TableBody.displayName = 'TableBody';
TableRow.displayName = 'TableRow';
TableHeaderCell.displayName = 'TableHeaderCell';
TableCell.displayName = 'TableCell';
