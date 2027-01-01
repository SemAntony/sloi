import { ScrollArea as ScrollAreaPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './scroll-area.module.scss';

/**
 * `ScrollArea` is a scrolling container with styled scrollbars.
 *
 * ## Features
 * - Native scrolling with custom scrollbars
 * - Needs a limited size
 *
 * ## Examples
 * ```tsx
 * <ScrollArea style={{ height: 200 }}>
 *   <ScrollAreaViewport>Long content</ScrollAreaViewport>
 *   <ScrollAreaScrollbar>
 *     <ScrollAreaThumb />
 *   </ScrollAreaScrollbar>
 *   <ScrollAreaCorner />
 * </ScrollArea>
 * ```
 *
 * ### Props
 * - `type` - When scrollbars show: `'hover'` (default), `'scroll'`, `'auto'` or `'always'`
 * - `scrollHideDelay` - Delay before hiding in ms (`number`, defaults to `600`)
 * - `dir` - Reading direction
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const ScrollArea = forwardRef<
  ComponentRef<typeof ScrollAreaPrimitive.Root>,
  ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root>
>(({ className, ...props }, ref) => (
  <ScrollAreaPrimitive.Root ref={ref} className={cn(styles.scrollAreaRoot, className)} {...props} />
));

ScrollArea.displayName = 'ScrollArea';
/**
 * `ScrollAreaRoot` is an alias of `ScrollArea`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <ScrollAreaRoot style={{ height: 200 }}>
 *   <ScrollAreaViewport>Long content</ScrollAreaViewport>
 *   <ScrollAreaScrollbar>
 *     <ScrollAreaThumb />
 *   </ScrollAreaScrollbar>
 *   <ScrollAreaCorner />
 * </ScrollAreaRoot>
 * ```
 *
 * ### Props
 * - `type` - When scrollbars show: `'hover'` (default), `'scroll'`, `'auto'` or `'always'`
 * - `scrollHideDelay` - Delay before hiding in ms (`number`, defaults to `600`)
 * - `dir` - Reading direction
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const ScrollAreaRoot = ScrollArea;

/**
 * `ScrollAreaScrollbar` is one scrollbar.
 *
 * ## Features
 * - Add a second one for horizontal scrolling
 *
 * ## Examples
 * ```tsx
 * <ScrollArea style={{ height: 200 }}>
 *   <ScrollAreaViewport>Long content</ScrollAreaViewport>
 *   <ScrollAreaScrollbar>
 *     <ScrollAreaThumb />
 *   </ScrollAreaScrollbar>
 *   <ScrollAreaCorner />
 * </ScrollArea>
 * ```
 *
 * ### Props
 * - `orientation` - `'vertical'` (default) or `'horizontal'`
 * - `forceMount` - Keep it mounted (`true`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const ScrollAreaScrollbar = forwardRef<
  ComponentRef<typeof ScrollAreaPrimitive.Scrollbar>,
  ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Scrollbar>
>(({ className, orientation = 'vertical', ...props }, ref) => (
  <ScrollAreaPrimitive.Scrollbar
    ref={ref}
    orientation={orientation}
    className={cn(styles.scrollAreaScrollbar, className)}
    {...props}
  />
));

ScrollAreaScrollbar.displayName = 'ScrollAreaScrollbar';

/**
 * `ScrollAreaThumb` is the draggable part of a scrollbar.
 *
 * ## Features
 * - Place it inside `ScrollAreaScrollbar`
 *
 * ## Examples
 * ```tsx
 * <ScrollArea style={{ height: 200 }}>
 *   <ScrollAreaViewport>Long content</ScrollAreaViewport>
 *   <ScrollAreaScrollbar>
 *     <ScrollAreaThumb />
 *   </ScrollAreaScrollbar>
 *   <ScrollAreaCorner />
 * </ScrollArea>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const ScrollAreaThumb = forwardRef<
  ComponentRef<typeof ScrollAreaPrimitive.Thumb>,
  ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Thumb>
>(({ className, ...props }, ref) => (
  <ScrollAreaPrimitive.Thumb ref={ref} className={cn(styles.scrollAreaThumb, className)} {...props} />
));

ScrollAreaThumb.displayName = 'ScrollAreaThumb';

/**
 * `ScrollAreaViewport` holds the scrolling content.
 *
 * ## Features
 * - Required inside `ScrollArea`
 *
 * ## Examples
 * ```tsx
 * <ScrollArea style={{ height: 200 }}>
 *   <ScrollAreaViewport>Long content</ScrollAreaViewport>
 *   <ScrollAreaScrollbar>
 *     <ScrollAreaThumb />
 *   </ScrollAreaScrollbar>
 *   <ScrollAreaCorner />
 * </ScrollArea>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const ScrollAreaViewport = forwardRef<
  ComponentRef<typeof ScrollAreaPrimitive.Viewport>,
  ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <ScrollAreaPrimitive.Viewport
    ref={ref}
    className={cn(styles.scrollAreaViewport, className)}
    {...props}
  />
));

ScrollAreaViewport.displayName = 'ScrollAreaViewport';

/**
 * `ScrollAreaCorner` fills the corner where two scrollbars meet.
 *
 * ## Features
 * - Visible only with both scrollbars
 *
 * ## Examples
 * ```tsx
 * <ScrollArea style={{ height: 200 }}>
 *   <ScrollAreaViewport>Long content</ScrollAreaViewport>
 *   <ScrollAreaScrollbar>
 *     <ScrollAreaThumb />
 *   </ScrollAreaScrollbar>
 *   <ScrollAreaCorner />
 * </ScrollArea>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const ScrollAreaCorner = forwardRef<
  ComponentRef<typeof ScrollAreaPrimitive.Corner>,
  ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Corner>
>(({ className, ...props }, ref) => (
  <ScrollAreaPrimitive.Corner ref={ref} className={cn(styles.scrollAreaCorner, className)} {...props} />
));

ScrollAreaCorner.displayName = 'ScrollAreaCorner';
