import { ToggleGroup as ToggleGroupPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './toggle-group.module.scss';

/**
 * `ToggleGroup` is a set of toggle buttons with single or multiple selection.
 *
 * ## Features
 * - Arrow key navigation
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <ToggleGroup type='single' value={plan} onValueChange={setPlan} aria-label='Alignment'>
 *   <ToggleGroupItem value='left'>Left</ToggleGroupItem>
 *   <ToggleGroupItem value='right'>Right</ToggleGroupItem>
 * </ToggleGroup>
 * ```
 *
 * ### Props
 * - `type` - `'single'` or `'multiple'` (required)
 * - `value`, `defaultValue` - `string` for single, `string[]` for multiple
 * - `onValueChange` - Called with the new value
 * - `disabled`, `orientation`, `loop`, `rovingFocus` - Behavior
 *
 * ### Returns
 * - A `<div role="group">`; `ref` points to it
 */
export const ToggleGroup = forwardRef<
  ComponentRef<typeof ToggleGroupPrimitive.Root>,
  ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>
>(({ className, ...props }, ref) => (
  <ToggleGroupPrimitive.Root ref={ref} className={cn(styles.toggleGroupRoot, className)} {...props} />
));

ToggleGroup.displayName = 'ToggleGroup';
/**
 * `ToggleGroupRoot` is an alias of `ToggleGroup`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <ToggleGroupRoot type='single' value={plan} onValueChange={setPlan} aria-label='Alignment'>
 *   <ToggleGroupItem value='left'>Left</ToggleGroupItem>
 *   <ToggleGroupItem value='right'>Right</ToggleGroupItem>
 * </ToggleGroupRoot>
 * ```
 *
 * ### Props
 * - `type` - `'single'` or `'multiple'` (required)
 * - `value`, `defaultValue` - `string` for single, `string[]` for multiple
 * - `onValueChange` - Called with the new value
 * - `disabled`, `orientation`, `loop`, `rovingFocus` - Behavior
 *
 * ### Returns
 * - A `<div role="group">`; `ref` points to it
 */
export const ToggleGroupRoot = ToggleGroup;

/**
 * `ToggleGroupItem` is one button of a `ToggleGroup`.
 *
 * ## Features
 * - Pressed state comes from the group
 *
 * ## Examples
 * ```tsx
 * <ToggleGroup type='single' value={plan} onValueChange={setPlan} aria-label='Alignment'>
 *   <ToggleGroupItem value='left'>Left</ToggleGroupItem>
 *   <ToggleGroupItem value='right'>Right</ToggleGroupItem>
 * </ToggleGroup>
 * ```
 *
 * ### Props
 * - `value` - Value of the button (`string`, required)
 * - `disabled` - Disables it (`boolean`)
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const ToggleGroupItem = forwardRef<
  ComponentRef<typeof ToggleGroupPrimitive.Item>,
  ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item>
>(({ className, ...props }, ref) => (
  <ToggleGroupPrimitive.Item
    ref={ref}
    className={cn(styles.toggleGroupItem, className)}
    {...props}
  />
));

ToggleGroupItem.displayName = 'ToggleGroupItem';
