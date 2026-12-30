import { Switch as SwitchPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './switch.module.scss';

/**
 * `Switch` toggles a setting on or off. Put a `SwitchThumb` inside, it is not added automatically.
 *
 * ## Features
 * - Controlled or uncontrolled
 * - Works in native forms
 *
 * ## Examples
 * ```tsx
 * <Label>
 *   <Switch checked={enabled} onCheckedChange={setEnabled}>
 *     <SwitchThumb />
 *   </Switch>
 *   Notifications
 * </Label>
 * ```
 *
 * ### Props
 * - `checked`, `defaultChecked` - State (`boolean`)
 * - `onCheckedChange` - Called with the new state
 * - `name`, `value`, `required`, `disabled` - Form settings
 *
 * ### Returns
 * - A `<button role="switch">`; `ref` points to it
 */
export const Switch = forwardRef<
  ComponentRef<typeof SwitchPrimitive.Root>,
  ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Root ref={ref} className={cn(styles.switchRoot, className)} {...props} />
));

Switch.displayName = 'Switch';
/**
 * `SwitchRoot` is an alias of `Switch`.
 *
 * ## Features
 * - Put a `SwitchThumb` inside
 *
 * ## Examples
 * ```tsx
 * <Label>
 *   <Switch checked={enabled} onCheckedChange={setEnabled}>
 *     <SwitchThumb />
 *   </Switch>
 *   Notifications
 * </Label>
 * ```
 *
 * ### Props
 * - `checked`, `defaultChecked` - State (`boolean`)
 * - `onCheckedChange` - Called with the new state
 * - `name`, `value`, `required`, `disabled` - Form settings
 *
 * ### Returns
 * - A `<button role="switch">`; `ref` points to it
 */
export const SwitchRoot = Switch;

/**
 * `SwitchThumb` is the moving knob of a `Switch`.
 *
 * ## Features
 * - Has `data-state` for styling
 *
 * ## Examples
 * ```tsx
 * <Label>
 *   <Switch checked={enabled} onCheckedChange={setEnabled}>
 *     <SwitchThumb />
 *   </Switch>
 *   Notifications
 * </Label>
 * ```
 *
 * ### Props
 * - Native `<span>` attributes
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const SwitchThumb = forwardRef<
  ComponentRef<typeof SwitchPrimitive.Thumb>,
  ComponentPropsWithoutRef<typeof SwitchPrimitive.Thumb>
>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Thumb ref={ref} className={cn(styles.switchThumb, className)} {...props} />
));

SwitchThumb.displayName = 'SwitchThumb';
