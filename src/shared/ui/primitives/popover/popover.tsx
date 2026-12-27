import { Popover as PopoverPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './popover.module.scss';

/**
 * `Popover` is a floating panel with interactive content, opened by a click.
 *
 * ## Features
 * - Closes on Escape and outside clicks
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <Popover>
 *   <PopoverTrigger>Open</PopoverTrigger>
 *   <PopoverPortal>
 *     <PopoverContent>
 *       Filters
 *     </PopoverContent>
 *   </PopoverPortal>
 * </Popover>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Open state (`boolean`)
 * - `onOpenChange` - Called when it opens or closes (`(open: boolean) => void`)
 * - `modal` - Traps focus and blocks the page (`boolean`, defaults to `false`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const Popover = PopoverPrimitive.Root;
/**
 * `PopoverRoot` is an alias of `Popover`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <PopoverRoot>
 *   <PopoverTrigger>Open</PopoverTrigger>
 *   <PopoverPortal>
 *     <PopoverContent>
 *       Filters
 *     </PopoverContent>
 *   </PopoverPortal>
 * </PopoverRoot>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Open state (`boolean`)
 * - `onOpenChange` - Called when it opens or closes (`(open: boolean) => void`)
 * - `modal` - Traps focus and blocks the page (`boolean`, defaults to `false`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const PopoverRoot = PopoverPrimitive.Root;

/**
 * `PopoverTrigger` toggles the popover.
 *
 * ## Features
 * - Sets `aria-expanded`
 *
 * ## Examples
 * ```tsx
 * <Popover>
 *   <PopoverTrigger>Open</PopoverTrigger>
 *   <PopoverPortal>
 *     <PopoverContent>
 *       Filters
 *     </PopoverContent>
 *   </PopoverPortal>
 * </Popover>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const PopoverTrigger = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Trigger ref={ref} className={cn(styles.popoverTrigger, className)} {...props} />
));

PopoverTrigger.displayName = 'PopoverTrigger';

/**
 * `PopoverAnchor` is an optional element the panel is positioned against instead of the trigger.
 *
 * ## Features
 * - Separates position from the trigger
 *
 * ## Examples
 * ```tsx
 * <Popover>
 *   <PopoverAnchor>Position here</PopoverAnchor>
 *   <PopoverTrigger>Open</PopoverTrigger>
 *   <PopoverPortal>
 *     <PopoverContent>
 *       Filters
 *     </PopoverContent>
 *   </PopoverPortal>
 * </Popover>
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
export const PopoverAnchor = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Anchor>,
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Anchor>
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Anchor ref={ref} className={cn(styles.popoverAnchor, className)} {...props} />
));

PopoverAnchor.displayName = 'PopoverAnchor';

/**
 * `PopoverPortal` renders the panel outside the parent DOM tree.
 *
 * ## Features
 * - Avoids clipping
 *
 * ## Examples
 * ```tsx
 * <Popover>
 *   <PopoverTrigger>Open</PopoverTrigger>
 *   <PopoverPortal>
 *     <PopoverContent>
 *       Filters
 *     </PopoverContent>
 *   </PopoverPortal>
 * </Popover>
 * ```
 *
 * ### Props
 * - `container` - Target element (defaults to `document.body`)
 * - `forceMount` - Keep it mounted for animations (`true`)
 *
 * ### Returns
 * - Its children, portaled
 */
export const PopoverPortal = PopoverPrimitive.Portal;

/**
 * `PopoverContent` is the floating panel.
 *
 * ## Features
 * - Avoids collisions with the viewport
 *
 * ## Examples
 * ```tsx
 * <Popover>
 *   <PopoverTrigger>Open</PopoverTrigger>
 *   <PopoverPortal>
 *     <PopoverContent>
 *       Filters
 *     </PopoverContent>
 *   </PopoverPortal>
 * </Popover>
 * ```
 *
 * ### Props
 * - `side` - `'top' | 'right' | 'bottom' | 'left'`, defaults to `'bottom'`
 * - `align` - `'start' | 'center' | 'end'`, defaults to `'center'`
 * - `sideOffset` - Distance from the trigger in px (`number`, defaults to `8`)
 * - `onEscapeKeyDown`, `onOpenAutoFocus`, `onCloseAutoFocus` - Event handlers; `preventDefault` cancels the default
 *
 * ### Returns
 * - A `<div role="dialog">`; `ref` points to it
 */
export const PopoverContent = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Content>,
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, sideOffset = 8, ...props }, ref) => (
  <PopoverPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(styles.surfaceFloating, styles.popoverContent, className)}
    {...props}
  />
));

PopoverContent.displayName = 'PopoverContent';

/**
 * `PopoverArrow` is an arrow pointing to the trigger.
 *
 * ## Features
 * - Place it inside `PopoverContent`
 *
 * ## Examples
 * ```tsx
 * <Popover>
 *   <PopoverTrigger>Open</PopoverTrigger>
 *   <PopoverPortal>
 *     <PopoverContent>
 *       Filters
 *       <PopoverArrow />
 *     </PopoverContent>
 *   </PopoverPortal>
 * </Popover>
 * ```
 *
 * ### Props
 * - `width`, `height` - Size in px (`number`)
 * - `className` - Extra class
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const PopoverArrow = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Arrow>,
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Arrow ref={ref} className={cn(styles.popoverArrow, className)} {...props} />
));

PopoverArrow.displayName = 'PopoverArrow';

/**
 * `PopoverClose` closes the popover from inside.
 *
 * ## Features
 * - Place it inside `PopoverContent`
 *
 * ## Examples
 * ```tsx
 * <Popover>
 *   <PopoverTrigger>Open</PopoverTrigger>
 *   <PopoverPortal>
 *     <PopoverContent>
 *       <PopoverClose>Close</PopoverClose>
 *     </PopoverContent>
 *   </PopoverPortal>
 * </Popover>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const PopoverClose = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Close>,
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Close>
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Close ref={ref} className={cn(styles.closeButton, className)} {...props} />
));

PopoverClose.displayName = 'PopoverClose';
