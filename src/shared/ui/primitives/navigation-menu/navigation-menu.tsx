import { NavigationMenu as NavigationMenuPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ReactNode } from 'react';
import { cn } from '../../../lib/cn/cn';
import { ChevronDownIcon } from '../_internal/common';
import styles from './navigation-menu.module.scss';

/**
 * `NavigationMenu` is site navigation with links and dropdown panels.
 *
 * ## Features
 * - Opens on hover and click
 * - Keyboard navigation
 * - Optional shared viewport and indicator
 *
 * ## Examples
 * ```tsx
 * <NavigationMenu aria-label='Main'>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href='/ui'>UI kit</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink href='/docs'>Docs</NavigationMenuLink>
 *     </NavigationMenuItem>
 *     <NavigationMenuIndicator />
 *   </NavigationMenuList>
 *   <NavigationMenuViewport />
 * </NavigationMenu>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue`, `onValueChange` - Open item (`string`)
 * - `delayDuration` - Hover delay in ms (`number`, defaults to `200`)
 * - `skipDelayDuration` - Window without delay in ms (`number`, defaults to `300`)
 * - `orientation` - `'horizontal'` (default) or `'vertical'`
 *
 * ### Returns
 * - A `<nav>`; `ref` points to it
 */
export const NavigationMenu = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Root>,
  ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn(styles.navigationMenuRoot, className)}
    {...props}
  />
));

NavigationMenu.displayName = 'NavigationMenu';

/**
 * `NavigationMenuRoot` is an alias of `NavigationMenu`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <NavigationMenuRoot aria-label='Main'>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href='/ui'>UI kit</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink href='/docs'>Docs</NavigationMenuLink>
 *     </NavigationMenuItem>
 *     <NavigationMenuIndicator />
 *   </NavigationMenuList>
 *   <NavigationMenuViewport />
 * </NavigationMenuRoot>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue`, `onValueChange` - Open item (`string`)
 * - `delayDuration` - Hover delay in ms (`number`, defaults to `200`)
 * - `skipDelayDuration` - Window without delay in ms (`number`, defaults to `300`)
 * - `orientation` - `'horizontal'` (default) or `'vertical'`
 *
 * ### Returns
 * - A `<nav>`; `ref` points to it
 */
export const NavigationMenuRoot = NavigationMenu;

/**
 * `NavigationMenuSub` is a nested navigation menu inside a content panel.
 *
 * ## Features
 * - One item can stay open through `defaultValue`
 *
 * ## Examples
 * ```tsx
 * <NavigationMenuSub defaultValue='ui'>
 *   <NavigationMenuList>
 *     <NavigationMenuItem value='ui'>
 *       <NavigationMenuTrigger>UI</NavigationMenuTrigger>
 *       <NavigationMenuContent>Components</NavigationMenuContent>
 *     </NavigationMenuItem>
 *   </NavigationMenuList>
 * </NavigationMenuSub>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue`, `onValueChange` - Open item (`string`)
 * - `orientation` - Layout direction
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const NavigationMenuSub = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Sub>,
  ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Sub>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Sub
    ref={ref}
    className={cn(styles.navigationMenuSub, className)}
    {...props}
  />
));

NavigationMenuSub.displayName = 'NavigationMenuSub';

/**
 * `NavigationMenuList` is the list of top-level items.
 *
 * ## Features
 * - Place it inside `NavigationMenu`
 *
 * ## Examples
 * ```tsx
 * <NavigationMenu aria-label='Main'>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href='/ui'>UI kit</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink href='/docs'>Docs</NavigationMenuLink>
 *     </NavigationMenuItem>
 *     <NavigationMenuIndicator />
 *   </NavigationMenuList>
 *   <NavigationMenuViewport />
 * </NavigationMenu>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<ul>`; `ref` points to it
 */
export const NavigationMenuList = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.List>,
  ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List
    ref={ref}
    className={cn(styles.navigationMenuList, className)}
    {...props}
  />
));

NavigationMenuList.displayName = 'NavigationMenuList';

/**
 * `NavigationMenuItem` is one entry: a link, or a trigger with content.
 *
 * ## Features
 * - Place it inside `NavigationMenuList`
 *
 * ## Examples
 * ```tsx
 * <NavigationMenu aria-label='Main'>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href='/ui'>UI kit</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink href='/docs'>Docs</NavigationMenuLink>
 *     </NavigationMenuItem>
 *     <NavigationMenuIndicator />
 *   </NavigationMenuList>
 *   <NavigationMenuViewport />
 * </NavigationMenu>
 * ```
 *
 * ### Props
 * - `value` - Id of the item (`string`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<li>`; `ref` points to it
 */
export const NavigationMenuItem = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Item>,
  ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Item>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Item
    ref={ref}
    className={cn(styles.navigationMenuItem, className)}
    {...props}
  />
));

NavigationMenuItem.displayName = 'NavigationMenuItem';

/**
 * Props of {@link NavigationMenuTrigger}.
 *
 * ### Props
 * - `chevron` - Custom icon (`ReactNode`)
 * - `showChevron` - Shows the icon (`boolean`)
 * - Radix `NavigationMenu.Trigger` props
 */
export type NavigationMenuTriggerProps = ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger> & {
  /**
   * Custom icon instead of the chevron.
   */
  chevron?: ReactNode;
  /**
   * Shows the icon.
   * @default true
   */
  showChevron?: boolean;
};

/**
 * `NavigationMenuTrigger` opens the panel of its item.
 *
 * ## Features
 * - Built-in chevron that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <NavigationMenu aria-label='Main'>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href='/ui'>UI kit</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink href='/docs'>Docs</NavigationMenuLink>
 *     </NavigationMenuItem>
 *     <NavigationMenuIndicator />
 *   </NavigationMenuList>
 *   <NavigationMenuViewport />
 * </NavigationMenu>
 * ```
 *
 * ### Props
 * - `chevron` - Custom icon (`ReactNode`)
 * - `showChevron` - Shows the icon (`boolean`, defaults to `true`)
 * - `asChild` - Use the child element; no chevron is added
 * - `disabled` - Disables it
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const NavigationMenuTrigger = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Trigger>,
  NavigationMenuTriggerProps
>(({ className, children, chevron, showChevron = true, asChild, ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger
    ref={ref}
    className={cn(styles.navigationMenuTrigger, className)}
    asChild={asChild}
    {...props}
  >
    {asChild
      ? children
      : (
        <>
          {children}
          {showChevron && (chevron ?? <ChevronDownIcon className={styles.triggerChevron} aria-hidden />)}
        </>
      )}
  </NavigationMenuPrimitive.Trigger>
));

NavigationMenuTrigger.displayName = 'NavigationMenuTrigger';

/**
 * `NavigationMenuContent` is the panel of an item.
 *
 * ## Features
 * - Shown in the `NavigationMenuViewport` when there is one
 *
 * ## Examples
 * ```tsx
 * <NavigationMenu aria-label='Main'>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href='/ui'>UI kit</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink href='/docs'>Docs</NavigationMenuLink>
 *     </NavigationMenuItem>
 *     <NavigationMenuIndicator />
 *   </NavigationMenuList>
 *   <NavigationMenuViewport />
 * </NavigationMenu>
 * ```
 *
 * ### Props
 * - `forceMount` - Keep it mounted (`true`)
 * - `onEscapeKeyDown`, `onPointerDownOutside` - Event handlers
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const NavigationMenuContent = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Content>,
  ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Content
    ref={ref}
    className={cn(styles.surfaceFloating, styles.navigationMenuContent, className)}
    {...props}
  />
));

NavigationMenuContent.displayName = 'NavigationMenuContent';

/**
 * `NavigationMenuLink` is a navigation link.
 *
 * ## Features
 * - Use `active` for the current page
 * - Use `asChild` for a router link
 *
 * ## Examples
 * ```tsx
 * <NavigationMenu aria-label='Main'>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href='/ui'>UI kit</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink href='/docs'>Docs</NavigationMenuLink>
 *     </NavigationMenuItem>
 *     <NavigationMenuIndicator />
 *   </NavigationMenuList>
 *   <NavigationMenuViewport />
 * </NavigationMenu>
 * ```
 *
 * ### Props
 * - `href` - Target (`string`)
 * - `active` - Current page, sets `aria-current` (`boolean`)
 * - `onSelect` - Called on activation
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - An `<a>`; `ref` points to it
 */
export const NavigationMenuLink = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Link>,
  ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Link>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Link
    ref={ref}
    className={cn(styles.navigationMenuLink, className)}
    {...props}
  />
));

NavigationMenuLink.displayName = 'NavigationMenuLink';

/**
 * `NavigationMenuIndicator` marks the trigger of the open panel.
 *
 * ## Features
 * - Place it inside `NavigationMenuList`
 *
 * ## Examples
 * ```tsx
 * <NavigationMenu aria-label='Main'>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href='/ui'>UI kit</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink href='/docs'>Docs</NavigationMenuLink>
 *     </NavigationMenuItem>
 *     <NavigationMenuIndicator />
 *   </NavigationMenuList>
 *   <NavigationMenuViewport />
 * </NavigationMenu>
 * ```
 *
 * ### Props
 * - `forceMount` - Keep it mounted (`true`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>` while a panel is open; `ref` points to it
 */
export const NavigationMenuIndicator = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Indicator>,
  ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Indicator>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Indicator
    ref={ref}
    className={cn(styles.navigationMenuIndicator, className)}
    {...props}
  />
));

NavigationMenuIndicator.displayName = 'NavigationMenuIndicator';

/**
 * `NavigationMenuViewport` is the shared area where panels are shown. Place it inside `NavigationMenu`, outside the list.
 *
 * ## Features
 * - One animated container for all panels
 *
 * ## Examples
 * ```tsx
 * <NavigationMenu aria-label='Main'>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href='/ui'>UI kit</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink href='/docs'>Docs</NavigationMenuLink>
 *     </NavigationMenuItem>
 *     <NavigationMenuIndicator />
 *   </NavigationMenuList>
 *   <NavigationMenuViewport />
 * </NavigationMenu>
 * ```
 *
 * ### Props
 * - `forceMount` - Keep it mounted (`true`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>` while a panel is open; `ref` points to it
 */
export const NavigationMenuViewport = forwardRef<
  ComponentRef<typeof NavigationMenuPrimitive.Viewport>,
  ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Viewport
    ref={ref}
    className={cn(styles.surfaceFloating, styles.navigationMenuViewport, className)}
    {...props}
  />
));

NavigationMenuViewport.displayName = 'NavigationMenuViewport';
