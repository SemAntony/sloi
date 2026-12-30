import { Separator as SeparatorPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './separator.module.scss';

/**
 * `Separator` is a line between pieces of content.
 *
 * ## Features
 * - Horizontal or vertical
 * - Can be hidden from assistive technology
 *
 * ## Examples
 * ```tsx
 * <Separator />
 * <Separator orientation='vertical' decorative />
 * ```
 *
 * ### Props
 * - `orientation` - `'horizontal'` (default) or `'vertical'`
 * - `decorative` - Purely visual (`boolean`, defaults to `false`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const Separator = forwardRef<
  ComponentRef<typeof SeparatorPrimitive.Root>,
  ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SeparatorPrimitive.Root ref={ref} className={cn(styles.separator, className)} {...props} />
));

Separator.displayName = 'Separator';
/**
 * `SeparatorRoot` is an alias of `Separator`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <SeparatorRoot />
 * <SeparatorRoot orientation='vertical' decorative />
 * ```
 *
 * ### Props
 * - `orientation` - `'horizontal'` (default) or `'vertical'`
 * - `decorative` - Purely visual (`boolean`, defaults to `false`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const SeparatorRoot = Separator;
