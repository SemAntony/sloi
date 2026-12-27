import { HoverCard as HoverCardPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './hover-card.module.scss';

/**
 * `HoverCard` shows a preview of a link when it is hovered or focused.
 *
 * ## Features
 * - Open and close delays
 * - For sighted pointer users: keep essential content reachable another way
 *
 * ## Examples
 * ```tsx
 * <HoverCard>
 *   <HoverCardTrigger href='/users/sem'>Sem</HoverCardTrigger>
 *   <HoverCardPortal>
 *     <HoverCardContent>
 *       Profile preview
 *     </HoverCardContent>
 *   </HoverCardPortal>
 * </HoverCard>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Open state (`boolean`)
 * - `onOpenChange` - Called when it opens or closes (`(open: boolean) => void`)
 * - `openDelay` - Delay before opening in ms (`number`, defaults to `700`)
 * - `closeDelay` - Delay before closing in ms (`number`, defaults to `300`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const HoverCard = HoverCardPrimitive.Root;
/**
 * `HoverCardRoot` is an alias of `HoverCard`.
 *
 * ## Features
 * - Same component and props
 * - For sighted pointer users: keep essential content reachable another way
 *
 * ## Examples
 * ```tsx
 * <HoverCardRoot>
 *   <HoverCardTrigger href='/users/sem'>Sem</HoverCardTrigger>
 *   <HoverCardPortal>
 *     <HoverCardContent>
 *       Profile preview
 *     </HoverCardContent>
 *   </HoverCardPortal>
 * </HoverCardRoot>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Open state (`boolean`)
 * - `onOpenChange` - Called when it opens or closes (`(open: boolean) => void`)
 * - `openDelay` - Delay before opening in ms (`number`, defaults to `700`)
 * - `closeDelay` - Delay before closing in ms (`number`, defaults to `300`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const HoverCardRoot = HoverCardPrimitive.Root;
/**
 * `HoverCardTrigger` is the link that shows the card.
 *
 * ## Features
 * - Works with `asChild`
 *
 * ## Examples
 * ```tsx
 * <HoverCard>
 *   <HoverCardTrigger href='/users/sem'>Sem</HoverCardTrigger>
 *   <HoverCardPortal>
 *     <HoverCardContent>
 *       Profile preview
 *     </HoverCardContent>
 *   </HoverCardPortal>
 * </HoverCard>
 * ```
 *
 * ### Props
 * - `href` - Link target (`string`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - An `<a>`; `ref` points to it
 */
export const HoverCardTrigger = forwardRef<
  ComponentRef<typeof HoverCardPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof HoverCardPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <HoverCardPrimitive.Trigger
    ref={ref}
    className={cn(styles.hoverCardTrigger, className)}
    {...props}
  />
));

HoverCardTrigger.displayName = 'HoverCardTrigger';

/**
 * `HoverCardPortal` renders the card outside the parent DOM tree.
 *
 * ## Features
 * - Avoids clipping
 *
 * ## Examples
 * ```tsx
 * <HoverCard>
 *   <HoverCardTrigger href='/users/sem'>Sem</HoverCardTrigger>
 *   <HoverCardPortal>
 *     <HoverCardContent>
 *       Profile preview
 *     </HoverCardContent>
 *   </HoverCardPortal>
 * </HoverCard>
 * ```
 *
 * ### Props
 * - `container` - Target element (defaults to `document.body`)
 * - `forceMount` - Keep it mounted for animations (`true`)
 *
 * ### Returns
 * - Its children, portaled
 */
export const HoverCardPortal = HoverCardPrimitive.Portal;

/**
 * `HoverCardContent` is the floating card.
 *
 * ## Features
 * - Avoids collisions with the viewport
 *
 * ## Examples
 * ```tsx
 * <HoverCard>
 *   <HoverCardTrigger href='/users/sem'>Sem</HoverCardTrigger>
 *   <HoverCardPortal>
 *     <HoverCardContent>
 *       Profile preview
 *     </HoverCardContent>
 *   </HoverCardPortal>
 * </HoverCard>
 * ```
 *
 * ### Props
 * - `side` - `'top' | 'right' | 'bottom' | 'left'`, defaults to `'bottom'`
 * - `align` - `'start' | 'center' | 'end'`, defaults to `'center'`
 * - `sideOffset` - Distance from the trigger in px (`number`, defaults to `8`)
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const HoverCardContent = forwardRef<
  ComponentRef<typeof HoverCardPrimitive.Content>,
  ComponentPropsWithoutRef<typeof HoverCardPrimitive.Content>
>(({ className, sideOffset = 8, ...props }, ref) => (
  <HoverCardPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(styles.surfaceFloating, styles.hoverCardContent, className)}
    {...props}
  />
));

HoverCardContent.displayName = 'HoverCardContent';

/**
 * `HoverCardArrow` is an arrow pointing to the link.
 *
 * ## Features
 * - Place it inside `HoverCardContent`
 *
 * ## Examples
 * ```tsx
 * <HoverCard>
 *   <HoverCardTrigger href='/users/sem'>Sem</HoverCardTrigger>
 *   <HoverCardPortal>
 *     <HoverCardContent>
 *       Profile preview
 *       <HoverCardArrow />
 *     </HoverCardContent>
 *   </HoverCardPortal>
 * </HoverCard>
 * ```
 *
 * ### Props
 * - `width`, `height` - Size in px (`number`)
 * - `className` - Extra class
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const HoverCardArrow = forwardRef<
  ComponentRef<typeof HoverCardPrimitive.Arrow>,
  ComponentPropsWithoutRef<typeof HoverCardPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <HoverCardPrimitive.Arrow ref={ref} className={cn(styles.hoverCardArrow, className)} {...props} />
));

HoverCardArrow.displayName = 'HoverCardArrow';
