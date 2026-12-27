import { Toolbar as ToolbarPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './toolbar.module.scss';

/**
 * `Toolbar` is a row of controls with one tab stop and arrow key navigation.
 *
 * ## Features
 * - Buttons, links, toggle groups and separators
 *
 * ## Examples
 * ```tsx
 * <Toolbar aria-label='Formatting'>
 *   <ToolbarToggleGroup type='multiple' aria-label='Style'>
 *     <ToolbarToggleItem value='bold'>B</ToolbarToggleItem>
 *     <ToolbarToggleItem value='italic'>I</ToolbarToggleItem>
 *   </ToolbarToggleGroup>
 *   <ToolbarSeparator />
 *   <ToolbarLink href='/help'>Help</ToolbarLink>
 *   <ToolbarButton onClick={save}>Save</ToolbarButton>
 * </Toolbar>
 * ```
 *
 * ### Props
 * - `orientation` - `'horizontal'` (default) or `'vertical'`
 * - `loop` - Wraps keyboard focus (`boolean`, defaults to `true`)
 * - `dir` - Reading direction
 *
 * ### Returns
 * - A `<div role="toolbar">`; `ref` points to it
 */
export const Toolbar = forwardRef<
  ComponentRef<typeof ToolbarPrimitive.Root>,
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <ToolbarPrimitive.Root ref={ref} className={cn(styles.toolbarRoot, className)} {...props} />
));

Toolbar.displayName = 'Toolbar';
/**
 * `ToolbarRoot` is an alias of `Toolbar`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <ToolbarRoot aria-label='Formatting'>
 *   <ToolbarToggleGroup type='multiple' aria-label='Style'>
 *     <ToolbarToggleItem value='bold'>B</ToolbarToggleItem>
 *     <ToolbarToggleItem value='italic'>I</ToolbarToggleItem>
 *   </ToolbarToggleGroup>
 *   <ToolbarSeparator />
 *   <ToolbarLink href='/help'>Help</ToolbarLink>
 *   <ToolbarButton onClick={save}>Save</ToolbarButton>
 * </ToolbarRoot>
 * ```
 *
 * ### Props
 * - `orientation` - `'horizontal'` (default) or `'vertical'`
 * - `loop` - Wraps keyboard focus (`boolean`, defaults to `true`)
 * - `dir` - Reading direction
 *
 * ### Returns
 * - A `<div role="toolbar">`; `ref` points to it
 */
export const ToolbarRoot = Toolbar;

/**
 * `ToolbarButton` is a button of a `Toolbar`.
 *
 * ## Features
 * - Part of the toolbar keyboard navigation
 *
 * ## Examples
 * ```tsx
 * <Toolbar aria-label='Formatting'>
 *   <ToolbarToggleGroup type='multiple' aria-label='Style'>
 *     <ToolbarToggleItem value='bold'>B</ToolbarToggleItem>
 *     <ToolbarToggleItem value='italic'>I</ToolbarToggleItem>
 *   </ToolbarToggleGroup>
 *   <ToolbarSeparator />
 *   <ToolbarLink href='/help'>Help</ToolbarLink>
 *   <ToolbarButton onClick={save}>Save</ToolbarButton>
 * </Toolbar>
 * ```
 *
 * ### Props
 * - `disabled` - Disables it (`boolean`)
 * - Native attributes of the element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const ToolbarButton = forwardRef<
  ComponentRef<typeof ToolbarPrimitive.Button>,
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.Button>
>(({ className, ...props }, ref) => (
  <ToolbarPrimitive.Button ref={ref} className={cn(styles.toolbarButton, className)} {...props} />
));

ToolbarButton.displayName = 'ToolbarButton';

/**
 * `ToolbarLink` is a link of a `Toolbar`.
 *
 * ## Features
 * - Part of the toolbar keyboard navigation
 *
 * ## Examples
 * ```tsx
 * <Toolbar aria-label='Formatting'>
 *   <ToolbarToggleGroup type='multiple' aria-label='Style'>
 *     <ToolbarToggleItem value='bold'>B</ToolbarToggleItem>
 *     <ToolbarToggleItem value='italic'>I</ToolbarToggleItem>
 *   </ToolbarToggleGroup>
 *   <ToolbarSeparator />
 *   <ToolbarLink href='/help'>Help</ToolbarLink>
 *   <ToolbarButton onClick={save}>Save</ToolbarButton>
 * </Toolbar>
 * ```
 *
 * ### Props
 * - `href` - Target (`string`)
 * - Native attributes of the element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - An `<a>`; `ref` points to it
 */
export const ToolbarLink = forwardRef<
  ComponentRef<typeof ToolbarPrimitive.Link>,
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.Link>
>(({ className, ...props }, ref) => (
  <ToolbarPrimitive.Link ref={ref} className={cn(styles.toolbarLink, className)} {...props} />
));

ToolbarLink.displayName = 'ToolbarLink';

/**
 * `ToolbarSeparator` is a divider between groups of a `Toolbar`.
 *
 * ## Features
 * - Orientation follows the toolbar
 *
 * ## Examples
 * ```tsx
 * <Toolbar aria-label='Formatting'>
 *   <ToolbarToggleGroup type='multiple' aria-label='Style'>
 *     <ToolbarToggleItem value='bold'>B</ToolbarToggleItem>
 *     <ToolbarToggleItem value='italic'>I</ToolbarToggleItem>
 *   </ToolbarToggleGroup>
 *   <ToolbarSeparator />
 *   <ToolbarLink href='/help'>Help</ToolbarLink>
 *   <ToolbarButton onClick={save}>Save</ToolbarButton>
 * </Toolbar>
 * ```
 *
 * ### Props
 * - Native attributes of the element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div role="separator">`; `ref` points to it
 */
export const ToolbarSeparator = forwardRef<
  ComponentRef<typeof ToolbarPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <ToolbarPrimitive.Separator
    ref={ref}
    className={cn(styles.toolbarSeparator, className)}
    {...props}
  />
));

ToolbarSeparator.displayName = 'ToolbarSeparator';

/**
 * `ToolbarToggleGroup` is a toggle group inside a `Toolbar`.
 *
 * ## Features
 * - Part of the toolbar keyboard navigation
 *
 * ## Examples
 * ```tsx
 * <Toolbar aria-label='Formatting'>
 *   <ToolbarToggleGroup type='multiple' aria-label='Style'>
 *     <ToolbarToggleItem value='bold'>B</ToolbarToggleItem>
 *     <ToolbarToggleItem value='italic'>I</ToolbarToggleItem>
 *   </ToolbarToggleGroup>
 *   <ToolbarSeparator />
 *   <ToolbarLink href='/help'>Help</ToolbarLink>
 *   <ToolbarButton onClick={save}>Save</ToolbarButton>
 * </Toolbar>
 * ```
 *
 * ### Props
 * - `type` - `'single'` or `'multiple'` (required)
 * - `value`, `defaultValue`, `onValueChange` - Selection
 *
 * ### Returns
 * - A `<div role="group">`; `ref` points to it
 */
export const ToolbarToggleGroup = forwardRef<
  ComponentRef<typeof ToolbarPrimitive.ToggleGroup>,
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.ToggleGroup>
>(({ className, ...props }, ref) => (
  <ToolbarPrimitive.ToggleGroup
    ref={ref}
    className={cn(styles.toolbarToggleGroup, className)}
    {...props}
  />
));

ToolbarToggleGroup.displayName = 'ToolbarToggleGroup';

/**
 * `ToolbarToggleItem` is a toggle button of a `ToolbarToggleGroup`.
 *
 * ## Features
 * - Part of the toolbar keyboard navigation
 *
 * ## Examples
 * ```tsx
 * <Toolbar aria-label='Formatting'>
 *   <ToolbarToggleGroup type='multiple' aria-label='Style'>
 *     <ToolbarToggleItem value='bold'>B</ToolbarToggleItem>
 *     <ToolbarToggleItem value='italic'>I</ToolbarToggleItem>
 *   </ToolbarToggleGroup>
 *   <ToolbarSeparator />
 *   <ToolbarLink href='/help'>Help</ToolbarLink>
 *   <ToolbarButton onClick={save}>Save</ToolbarButton>
 * </Toolbar>
 * ```
 *
 * ### Props
 * - `value` - Value of the button (`string`, required)
 * - `disabled` - Disables it (`boolean`)
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const ToolbarToggleItem = forwardRef<
  ComponentRef<typeof ToolbarPrimitive.ToggleItem>,
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.ToggleItem>
>(({ className, ...props }, ref) => (
  <ToolbarPrimitive.ToggleItem
    ref={ref}
    className={cn(styles.toolbarToggleItem, className)}
    {...props}
  />
));

ToolbarToggleItem.displayName = 'ToolbarToggleItem';
