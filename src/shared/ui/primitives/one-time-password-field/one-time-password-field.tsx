import { unstable_OneTimePasswordField as OneTimePasswordFieldPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './one-time-password-field.module.scss';

/**
 * `OneTimePasswordField` enters a one-time code in one input per character.
 *
 * ## Features
 * - Paste and autofill of the whole code
 * - Keyboard navigation between inputs
 *
 * ## Examples
 * ```tsx
 * <OneTimePasswordField value={code} onValueChange={setCode} autoSubmit>
 *   <OneTimePasswordFieldInput aria-label='Digit 1' />
 *   <OneTimePasswordFieldInput aria-label='Digit 2' />
 *   <OneTimePasswordFieldInput aria-label='Digit 3' />
 *   <OneTimePasswordFieldInput aria-label='Digit 4' />
 *   <OneTimePasswordFieldHiddenInput name='code' />
 * </OneTimePasswordField>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue`, `onValueChange` - The whole code (`string`)
 * - `validationType` - `'numeric'` (default), `'alpha'`, `'alphanumeric'` or `'none'`
 * - `autoSubmit`, `onAutoSubmit` - Submit when all inputs are filled
 * - `type` - `'text'` or `'password'`
 * - `disabled`, `readOnly`, `placeholder`, `orientation` - Input settings
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 *
 * @experimental Wraps an `unstable_` Radix primitive: the API may change in minor releases.
 */
export const OneTimePasswordField = forwardRef<
  ComponentRef<typeof OneTimePasswordFieldPrimitive.Root>,
  ComponentPropsWithoutRef<typeof OneTimePasswordFieldPrimitive.Root>
>(({ className, ...props }, ref) => (
  <OneTimePasswordFieldPrimitive.Root
    ref={ref}
    className={cn(styles.otpRoot, className)}
    {...props}
  />
));

OneTimePasswordField.displayName = 'OneTimePasswordField';
/**
 * `OneTimePasswordFieldRoot` is an alias of `OneTimePasswordField`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <OneTimePasswordField value={code} onValueChange={setCode} autoSubmit>
 *   <OneTimePasswordFieldInput aria-label='Digit 1' />
 *   <OneTimePasswordFieldInput aria-label='Digit 2' />
 *   <OneTimePasswordFieldInput aria-label='Digit 3' />
 *   <OneTimePasswordFieldInput aria-label='Digit 4' />
 *   <OneTimePasswordFieldHiddenInput name='code' />
 * </OneTimePasswordField>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue`, `onValueChange` - The whole code (`string`)
 * - `validationType` - `'numeric'` (default), `'alpha'`, `'alphanumeric'` or `'none'`
 * - `autoSubmit`, `onAutoSubmit` - Submit when all inputs are filled
 * - `type` - `'text'` or `'password'`
 * - `disabled`, `readOnly`, `placeholder`, `orientation` - Input settings
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 *
 * @experimental Wraps an `unstable_` Radix primitive: the API may change in minor releases.
 */
export const OneTimePasswordFieldRoot = OneTimePasswordField;

/**
 * `OneTimePasswordFieldInput` is the input of one character.
 *
 * ## Features
 * - Add one per character of the code
 *
 * ## Examples
 * ```tsx
 * <OneTimePasswordField value={code} onValueChange={setCode} autoSubmit>
 *   <OneTimePasswordFieldInput aria-label='Digit 1' />
 *   <OneTimePasswordFieldInput aria-label='Digit 2' />
 *   <OneTimePasswordFieldInput aria-label='Digit 3' />
 *   <OneTimePasswordFieldInput aria-label='Digit 4' />
 *   <OneTimePasswordFieldHiddenInput name='code' />
 * </OneTimePasswordField>
 * ```
 *
 * ### Props
 * - `index` - Position, helps the first render (`number`)
 * - `onInvalidChange` - Called with a rejected character
 *
 * ### Returns
 * - A `<input>`; `ref` points to it
 *
 * @experimental Wraps an `unstable_` Radix primitive: the API may change in minor releases.
 */
export const OneTimePasswordFieldInput = forwardRef<
  ComponentRef<typeof OneTimePasswordFieldPrimitive.Input>,
  ComponentPropsWithoutRef<typeof OneTimePasswordFieldPrimitive.Input>
>(({ className, ...props }, ref) => (
  <OneTimePasswordFieldPrimitive.Input
    ref={ref}
    className={cn(styles.otpInput, className)}
    {...props}
  />
));

OneTimePasswordFieldInput.displayName = 'OneTimePasswordFieldInput';

/**
 * `OneTimePasswordFieldHiddenInput` holds the whole code for native form submission.
 *
 * ## Features
 * - Place it inside the field
 *
 * ## Examples
 * ```tsx
 * <OneTimePasswordField value={code} onValueChange={setCode} autoSubmit>
 *   <OneTimePasswordFieldInput aria-label='Digit 1' />
 *   <OneTimePasswordFieldInput aria-label='Digit 2' />
 *   <OneTimePasswordFieldInput aria-label='Digit 3' />
 *   <OneTimePasswordFieldInput aria-label='Digit 4' />
 *   <OneTimePasswordFieldHiddenInput name='code' />
 * </OneTimePasswordField>
 * ```
 *
 * ### Props
 * - `name` - Form field name (`string`)
 *
 * ### Returns
 * - A `<input>`; `ref` points to it
 *
 * @experimental Wraps an `unstable_` Radix primitive: the API may change in minor releases.
 */
export const OneTimePasswordFieldHiddenInput = forwardRef<
  ComponentRef<typeof OneTimePasswordFieldPrimitive.HiddenInput>,
  ComponentPropsWithoutRef<typeof OneTimePasswordFieldPrimitive.HiddenInput>
>(({ className, ...props }, ref) => (
  <OneTimePasswordFieldPrimitive.HiddenInput
    ref={ref}
    className={cn(styles.otpHiddenInput, className)}
    {...props}
  />
));

OneTimePasswordFieldHiddenInput.displayName = 'OneTimePasswordFieldHiddenInput';
