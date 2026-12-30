import { AspectRatio as AspectRatioPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './aspect-ratio.module.scss';

/**
 * `AspectRatio` keeps its content in a fixed width to height ratio.
 *
 * ## Features
 * - Follows the width of the container
 *
 * ## Examples
 * ```tsx
 * <AspectRatio ratio={16 / 9}>
 *   <img src='/cover.png' alt='Cover' />
 * </AspectRatio>
 * ```
 *
 * ### Props
 * - `ratio` - Width divided by height (`number`, defaults to `1`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>` inside a sizing wrapper; `ref` points to the inner `<div>`
 */
export const AspectRatio = forwardRef<
  ComponentRef<typeof AspectRatioPrimitive.Root>,
  ComponentPropsWithoutRef<typeof AspectRatioPrimitive.Root>
>(({ className, ...props }, ref) => (
  <AspectRatioPrimitive.Root
    ref={ref}
    className={cn(styles.aspectRatioRoot, className)}
    {...props}
  />
));

AspectRatio.displayName = 'AspectRatio';
