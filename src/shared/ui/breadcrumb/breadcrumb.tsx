import { forwardRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn/cn';
import styles from './breadcrumb.module.scss';

/**
 * One step of a {@link Breadcrumb}.
 *
 * ### Props
 * - `label` - Text or content of the item (`ReactNode`).
 * - `href` - Renders the item as a link.
 * - `onClick` - Called when the item is activated. Not called for the current item.
 * - `disabled` - Makes the item inactive.
 */
export type BreadcrumbItem = {
  /**
   * Text or content of the item (`ReactNode`).
   */
  label: ReactNode;
  /**
   * Renders the item as a link.
   */
  href?: string;
  /**
   * Called when the item is activated. Not called for the current item.
   */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /**
   * Makes the item inactive.
   * @default false
   */
  disabled?: boolean;
};

/**
 * Props of {@link Breadcrumb}.
 *
 * ### Props
 * - `items` - Steps from the root to the current page (`BreadcrumbItem[]`).
 * - `currentIndex` - Index of the current item when controlled.
 * - `defaultCurrentIndex` - Initial current index when uncontrolled. Defaults to the last item.
 * - `onCurrentIndexChange` - Called with the index of an activated item.
 * - `separator` - Content between items.
 * - `label` - Accessible name of the `<nav>`.
 * - Other attributes of the `<nav>`
 */
export interface BreadcrumbProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * Steps from the root to the current page (`BreadcrumbItem[]`).
   */
  items: BreadcrumbItem[];
  /**
   * Index of the current item when controlled.
   */
  currentIndex?: number;
  /**
   * Initial current index when uncontrolled. Defaults to the last item.
   */
  defaultCurrentIndex?: number;
  /**
   * Called with the index of an activated item.
   */
  onCurrentIndexChange?: (index: number) => void;
  /**
   * Content between items.
   * @default '/'
   */
  separator?: ReactNode;
  /**
   * Accessible name of the `<nav>`.
   * @default 'Breadcrumb'
   */
  label?: string;
}

const clampIndex = (value: number, max: number) => Math.min(Math.max(value, 0), Math.max(max, 0));

/**
 * `Breadcrumb` shows the path to the current page.
 *
 * ## Features
 * - Links, buttons and disabled items
 * - Marks the current item with `aria-current="page"`
 * - Controlled or uncontrolled current item
 *
 * ## Examples
 * ```tsx
 * <Breadcrumb
 *   items={[
 *     { label: 'Home', href: '/' },
 *     { label: 'Projects', href: '/projects' },
 *     { label: 'sloi' }
 *   ]}
 * />
 * ```
 *
 * ### Props
 * - `items` - Steps from the root to the current page (`BreadcrumbItem[]`).
 * - `currentIndex` - Index of the current item when controlled.
 * - `defaultCurrentIndex` - Initial current index when uncontrolled. Defaults to the last item.
 * - `onCurrentIndexChange` - Called with the index of an activated item.
 * - `separator` - Content between items.
 * - `label` - Accessible name of the `<nav>`.
 * - Other attributes of the `<nav>`
 *
 * ### Returns
 * - A `<nav>` with an ordered list; `ref` points to the `<nav>`
 */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>((rawProps, ref) => {
  const {
    className,
    items,
    currentIndex,
    defaultCurrentIndex,
    onCurrentIndexChange,
    separator = '/',
    label = 'Breadcrumb',
    ...props
  } = rawProps;
  const isControlled = Object.prototype.hasOwnProperty.call(rawProps, 'currentIndex');
    const fallbackCurrentIndex = items.length > 0 ? items.length - 1 : 0;
    const [internalCurrentIndex, setInternalCurrentIndex] = useState(
      clampIndex(defaultCurrentIndex ?? fallbackCurrentIndex, items.length - 1)
    );
    const activeCurrentIndex = clampIndex(
      isControlled ? currentIndex ?? fallbackCurrentIndex : internalCurrentIndex,
      items.length - 1
    );

    const handleActivate = (index: number) => {
      if (!isControlled) {
        setInternalCurrentIndex(index);
      }
      onCurrentIndexChange?.(index);
    };

  return (
    <nav ref={ref} aria-label={label} className={cn(styles.root, className)} {...props}>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const isCurrent = index === activeCurrentIndex;

          return (
            <li key={`${index}-${item.href ?? 'item'}`} className={styles.item}>
              {isCurrent ? (
                <span className={styles.current} aria-current='page'>
                  {item.label}
                </span>
              ) : item.href ? (
                <a
                  className={styles.link}
                  href={item.href}
                  aria-disabled={item.disabled || undefined}
                  onClick={(event) => {
                    if (item.disabled) {
                      event.preventDefault();
                      return;
                    }
                    item.onClick?.(event);
                    handleActivate(index);
                  }}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  type='button'
                  className={styles.link}
                  disabled={item.disabled}
                  onClick={(event) => {
                    item.onClick?.(event);
                    handleActivate(index);
                  }}
                >
                  {item.label}
                </button>
              )}

              {index < items.length - 1 ? (
                <span className={styles.separator} aria-hidden='true'>
                  {separator}
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});

Breadcrumb.displayName = 'Breadcrumb';
