import { Toggle as TogglePrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './toggle.module.scss';

/**
 * `Toggle` is a button that stays pressed until clicked again.
 *
 * ## Features
 * - Controlled or uncontrolled
 * - Sets `aria-pressed`
 *
 * ## Examples
 * ```tsx
 * <Toggle pressed={enabled} onPressedChange={setEnabled} aria-label='Bold'>
 *   B
 * </Toggle>
 * ```
 *
 * ### Props
 * - `pressed`, `defaultPressed` - State (`boolean`)
 * - `onPressedChange` - Called with the new state
 * - `disabled` - Disables the button (`boolean`)
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const Toggle = forwardRef<
  ComponentRef<typeof TogglePrimitive.Root>,
  ComponentPropsWithoutRef<typeof TogglePrimitive.Root>
>(({ className, ...props }, ref) => (
  <TogglePrimitive.Root ref={ref} className={cn(styles.toggleRoot, className)} {...props} />
));

Toggle.displayName = 'Toggle';
/**
 * `ToggleRoot` is an alias of `Toggle`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <ToggleRoot pressed={enabled} onPressedChange={setEnabled} aria-label='Bold'>
 *   B
 * </ToggleRoot>
 * ```
 *
 * ### Props
 * - `pressed`, `defaultPressed` - State (`boolean`)
 * - `onPressedChange` - Called with the new state
 * - `disabled` - Disables the button (`boolean`)
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const ToggleRoot = Toggle;
