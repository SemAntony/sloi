import { unstable_PasswordToggleField as PasswordToggleFieldPrimitive } from 'radix-ui';
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ReactNode
} from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './password-toggle-field.module.scss';

/**
 * Props of {@link PasswordToggleField}.
 *
 * ### Props
 * - `className` - Class of the wrapper `<div>`.
 * - `children` - Input and toggle parts.
 * - `id`, `visible`, `defaultVisible`, `onVisibilityChange`
 */
export type PasswordToggleFieldProps = ComponentPropsWithoutRef<
  typeof PasswordToggleFieldPrimitive.Root
> & {
  /**
   * Class of the wrapper `<div>`.
   */
  className?: string;
  /**
   * Input and toggle parts.
   */
  children?: ReactNode;
};

/**
 * `PasswordToggleField` is a password input with a show and hide button.
 *
 * ## Features
 * - Hides the password again on form submit and reset
 * - Returns focus to the input after a pointer toggle
 *
 * ## Examples
 * ```tsx
 * <PasswordToggleField>
 *   <PasswordToggleFieldInput aria-label='Password' />
 *   <PasswordToggleFieldToggle>
 *     <PasswordToggleFieldSlot visible='Hide' hidden='Show' />
 *   </PasswordToggleFieldToggle>
 * </PasswordToggleField>
 * ```
 *
 * ### Props
 * - `visible`, `defaultVisible` - Whether the password is shown (`boolean`)
 * - `onVisibilityChange` - Called with the new state
 * - `className` - Class of the wrapper
 *
 * ### Returns
 * - A `<div>` with the parts; `ref` points to it
 *
 * @experimental Wraps an `unstable_` Radix primitive: the API may change in minor releases.
 */
export const PasswordToggleField = forwardRef<
  HTMLDivElement,
  PasswordToggleFieldProps
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn(styles.passwordFieldRoot, className)}>
    <PasswordToggleFieldPrimitive.Root {...props} />
  </div>
));

PasswordToggleField.displayName = 'PasswordToggleField';
/**
 * `PasswordToggleFieldRoot` is an alias of `PasswordToggleField`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <PasswordToggleField>
 *   <PasswordToggleFieldInput aria-label='Password' />
 *   <PasswordToggleFieldToggle>
 *     <PasswordToggleFieldSlot visible='Hide' hidden='Show' />
 *   </PasswordToggleFieldToggle>
 * </PasswordToggleField>
 * ```
 *
 * ### Props
 * - `visible`, `defaultVisible` - Whether the password is shown (`boolean`)
 * - `onVisibilityChange` - Called with the new state
 * - `className` - Class of the wrapper
 *
 * ### Returns
 * - A `<div>` with the parts; `ref` points to it
 *
 * @experimental Wraps an `unstable_` Radix primitive: the API may change in minor releases.
 */
export const PasswordToggleFieldRoot = PasswordToggleField;

/**
 * `PasswordToggleFieldInput` is the password input.
 *
 * ## Features
 * - Its type follows the visibility state
 *
 * ## Examples
 * ```tsx
 * <PasswordToggleField>
 *   <PasswordToggleFieldInput aria-label='Password' />
 *   <PasswordToggleFieldToggle>
 *     <PasswordToggleFieldSlot visible='Hide' hidden='Show' />
 *   </PasswordToggleFieldToggle>
 * </PasswordToggleField>
 * ```
 *
 * ### Props
 * - `autoComplete` - `'current-password'` (default) or `'new-password'`
 * - Native `<input>` attributes except `type`
 *
 * ### Returns
 * - A `<input>`; `ref` points to it
 *
 * @experimental Wraps an `unstable_` Radix primitive: the API may change in minor releases.
 */
export const PasswordToggleFieldInput = forwardRef<
  ComponentRef<typeof PasswordToggleFieldPrimitive.Input>,
  ComponentPropsWithoutRef<typeof PasswordToggleFieldPrimitive.Input>
>(({ className, ...props }, ref) => (
  <PasswordToggleFieldPrimitive.Input
    ref={ref}
    className={cn(styles.passwordInput, className)}
    {...props}
  />
));

PasswordToggleFieldInput.displayName = 'PasswordToggleFieldInput';

/**
 * `PasswordToggleFieldToggle` is the button that shows or hides the password.
 *
 * ## Features
 * - Gets a default accessible name when it has no text
 *
 * ## Examples
 * ```tsx
 * <PasswordToggleField>
 *   <PasswordToggleFieldInput aria-label='Password' />
 *   <PasswordToggleFieldToggle>
 *     <PasswordToggleFieldSlot visible='Hide' hidden='Show' />
 *   </PasswordToggleFieldToggle>
 * </PasswordToggleField>
 * ```
 *
 * ### Props
 * - Native `<button>` attributes except `type`
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 *
 * @experimental Wraps an `unstable_` Radix primitive: the API may change in minor releases.
 */
export const PasswordToggleFieldToggle = forwardRef<
  ComponentRef<typeof PasswordToggleFieldPrimitive.Toggle>,
  ComponentPropsWithoutRef<typeof PasswordToggleFieldPrimitive.Toggle>
>(({ className, ...props }, ref) => (
  <PasswordToggleFieldPrimitive.Toggle
    ref={ref}
    className={cn(styles.passwordToggle, className)}
    {...props}
  />
));

PasswordToggleFieldToggle.displayName = 'PasswordToggleFieldToggle';

/**
 * `PasswordToggleFieldSlot` renders different content for the visible and hidden states.
 *
 * ## Features
 * - Two nodes or a render function
 *
 * ## Examples
 * ```tsx
 * <PasswordToggleField>
 *   <PasswordToggleFieldInput aria-label='Password' />
 *   <PasswordToggleFieldToggle>
 *     <PasswordToggleFieldSlot visible='Hide' hidden='Show' />
 *   </PasswordToggleFieldToggle>
 * </PasswordToggleField>
 * ```
 *
 * ### Props
 * - `visible`, `hidden` - Content for each state (`ReactNode`)
 * - `render` - Alternative: `({ visible }) => ReactElement`
 *
 * ### Returns
 * - The content of the current state
 *
 * @experimental Wraps an `unstable_` Radix primitive: the API may change in minor releases.
 */
export const PasswordToggleFieldSlot = PasswordToggleFieldPrimitive.Slot;
PasswordToggleFieldSlot.displayName = 'PasswordToggleFieldSlot';

/**
 * `PasswordToggleFieldIcon` renders one of two icons by visibility state.
 *
 * ## Features
 * - Place it inside the toggle
 *
 * ## Examples
 * ```tsx
 * <PasswordToggleField>
 *   <PasswordToggleFieldInput aria-label='Password' />
 *   <PasswordToggleFieldToggle>
 *     <PasswordToggleFieldIcon visible={<IconEyeOff />} hidden={<IconEye />} />
 *   </PasswordToggleFieldToggle>
 * </PasswordToggleField>
 * ```
 *
 * ### Props
 * - `visible`, `hidden` - Icon for each state (`ReactElement`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - A `<svg>`; `ref` points to it
 *
 * @experimental Wraps an `unstable_` Radix primitive: the API may change in minor releases.
 */
export const PasswordToggleFieldIcon = forwardRef<
  ComponentRef<typeof PasswordToggleFieldPrimitive.Icon>,
  ComponentPropsWithoutRef<typeof PasswordToggleFieldPrimitive.Icon>
>(({ className, ...props }, ref) => (
  <PasswordToggleFieldPrimitive.Icon
    ref={ref}
    className={cn(styles.passwordIcon, className)}
    {...props}
  />
));

PasswordToggleFieldIcon.displayName = 'PasswordToggleFieldIcon';
