import { Collapsible as CollapsiblePrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ReactNode } from 'react';
import { cn } from '../../../lib/cn/cn';
import { ChevronDownIcon } from '../_internal/common';
import styles from './collapsible.module.scss';

/**
 * `Collapsible` shows and hides one block of content.
 *
 * ## Features
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <Collapsible>
 *   <CollapsibleTrigger>Details</CollapsibleTrigger>
 *   <CollapsibleContent>More information</CollapsibleContent>
 * </Collapsible>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Open state (`boolean`)
 * - `onOpenChange` - Called when it changes
 * - `disabled` - Disables it (`boolean`)
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const Collapsible = forwardRef<
  ComponentRef<typeof CollapsiblePrimitive.Root>,
  ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Root>
>(({ className, ...props }, ref) => (
  <CollapsiblePrimitive.Root
    ref={ref}
    className={cn(styles.collapsibleRoot, className)}
    {...props}
  />
));

Collapsible.displayName = 'Collapsible';

/**
 * `CollapsibleRoot` is an alias of `Collapsible`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <CollapsibleRoot>
 *   <CollapsibleTrigger>Details</CollapsibleTrigger>
 *   <CollapsibleContent>More information</CollapsibleContent>
 * </CollapsibleRoot>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Open state (`boolean`)
 * - `onOpenChange` - Called when it changes
 * - `disabled` - Disables it (`boolean`)
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const CollapsibleRoot = Collapsible;

/**
 * Props of {@link CollapsibleTrigger}.
 *
 * ### Props
 * - `icon` - Custom icon (`ReactNode`)
 * - `showIcon` - Shows the icon (`boolean`)
 * - Radix trigger props
 */
export type CollapsibleTriggerProps = ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Trigger> & {
  /**
   * Custom icon instead of the chevron. `null` shows nothing.
   */
  icon?: ReactNode;
  /**
   * Shows the icon.
   * @default true
   */
  showIcon?: boolean;
};

/**
 * `CollapsibleTrigger` toggles the content.
 *
 * ## Features
 * - Built-in chevron that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <Collapsible>
 *   <CollapsibleTrigger>Details</CollapsibleTrigger>
 *   <CollapsibleContent>More information</CollapsibleContent>
 * </Collapsible>
 * ```
 *
 * ### Props
 * - `icon` - Custom icon (`ReactNode`)
 * - `showIcon` - Shows the icon (`boolean`, defaults to `true`)
 * - `asChild` - Use the child element; no icon is added
 * - `disabled` - Disables it
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const CollapsibleTrigger = forwardRef<
  ComponentRef<typeof CollapsiblePrimitive.Trigger>,
  CollapsibleTriggerProps
>(({ className, children, icon, showIcon = true, asChild, ...props }, ref) => (
  <CollapsiblePrimitive.Trigger
    ref={ref}
    className={cn(styles.collapsibleTrigger, className)}
    asChild={asChild}
    {...props}
  >
    {asChild
      ? children
      : (
        <>
          {children}
          {showIcon && (icon === undefined ? <ChevronDownIcon className={styles.collapsibleChevron} /> : icon)}
        </>
      )}
  </CollapsiblePrimitive.Trigger>
));

CollapsibleTrigger.displayName = 'CollapsibleTrigger';

/**
 * `CollapsibleContent` is the hidden block.
 *
 * ## Features
 * - Rendered while open
 *
 * ## Examples
 * ```tsx
 * <Collapsible>
 *   <CollapsibleTrigger>Details</CollapsibleTrigger>
 *   <CollapsibleContent>More information</CollapsibleContent>
 * </Collapsible>
 * ```
 *
 * ### Props
 * - `forceMount` - Keep it mounted (`true`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const CollapsibleContent = forwardRef<
  ComponentRef<typeof CollapsiblePrimitive.Content>,
  ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Content>
>(({ className, ...props }, ref) => (
  <CollapsiblePrimitive.Content
    ref={ref}
    className={cn(styles.collapsibleContent, className)}
    {...props}
  />
));

CollapsibleContent.displayName = 'CollapsibleContent';

/**
 * `CollapsibleTriggerIcon` is the chevron that `CollapsibleTrigger` shows by default.
 *
 * ## Features
 * - For custom triggers
 *
 * ## Examples
 * ```tsx
 * <Collapsible>
 *   <CollapsibleTrigger showIcon={false}>
 *     Details <CollapsibleTriggerIcon />
 *   </CollapsibleTrigger>
 * </Collapsible>
 * ```
 *
 * ### Props
 * - `className` - Extra class
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`
 */
export const CollapsibleTriggerIcon = ChevronDownIcon;
