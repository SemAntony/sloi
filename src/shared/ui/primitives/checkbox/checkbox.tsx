import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ReactNode } from 'react';
import { cn } from '../../../lib/cn/cn';
import { CheckIcon } from '../_internal/common';
import styles from './checkbox.module.scss';

const IndeterminateIcon = ({ className }: { className?: string }) => (
  <span aria-hidden className={className}>
    −
  </span>
);

/**
 * Props of {@link CheckboxIndicator}.
 *
 * ### Props
 * - `checkedIcon` - Mark for the checked state.
 * - `indeterminateIcon` - Mark for the indeterminate state.
 * - `showDefaultIcons` - Renders the built-in marks when no children are given.
 * - Radix `Checkbox.Indicator` props
 */
export type CheckboxIndicatorProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Indicator> & {
  /**
   * Mark for the checked state.
   */
  checkedIcon?: ReactNode;
  /**
   * Mark for the indeterminate state.
   */
  indeterminateIcon?: ReactNode;
  /**
   * Renders the built-in marks when no children are given.
   * @default true
   */
  showDefaultIcons?: boolean;
};

/**
 * `CheckboxIndicator` is the mark inside a custom `Checkbox`.
 *
 * ## Features
 * - Rendered only while checked or indeterminate
 * - `Checkbox` already includes it
 *
 * ## Examples
 * ```tsx
 * <Checkbox showIndicator={false} aria-label='Favorite'>
 *   <CheckboxIndicator>*</CheckboxIndicator>
 * </Checkbox>
 * ```
 *
 * ### Props
 * - `checkedIcon`, `indeterminateIcon` - Custom marks (`ReactNode`)
 * - `showDefaultIcons` - Built-in marks (`boolean`, defaults to `true`)
 * - `forceMount` - Keep it mounted (`true`)
 *
 * ### Returns
 * - A `<span>` while checked, otherwise nothing
 */
export const CheckboxIndicator = forwardRef<
  ComponentRef<typeof CheckboxPrimitive.Indicator>,
  CheckboxIndicatorProps
>(({ className, children, checkedIcon, indeterminateIcon, showDefaultIcons = true, ...props }, ref) => (
  <CheckboxPrimitive.Indicator ref={ref} className={cn(styles.checkboxIndicator, className)} {...props}>
    {children ?? (showDefaultIcons ? (
      <>
        {checkedIcon ?? <CheckIcon className={styles.checkboxCheckIcon} />}
        {indeterminateIcon ?? <IndeterminateIcon className={styles.checkboxIndeterminateIcon} />}
      </>
    ) : null)}
  </CheckboxPrimitive.Indicator>
));

CheckboxIndicator.displayName = 'CheckboxIndicator';

/**
 * Props of {@link Checkbox}.
 *
 * ### Props
 * - `showIndicator` - Renders the indicator.
 * - `checkedIcon` - Mark for the checked state.
 * - `indeterminateIcon` - Mark for the indeterminate state.
 * - Radix `Checkbox.Root` props such as `checked`, `onCheckedChange`, `name` and `required`
 */
export type CheckboxProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> & {
  /**
   * Renders the indicator.
   * @default true
   */
  showIndicator?: boolean;
  /**
   * Mark for the checked state.
   */
  checkedIcon?: ReactNode;
  /**
   * Mark for the indeterminate state.
   */
  indeterminateIcon?: ReactNode;
};

/**
 * `Checkbox` lets the user turn an option on or off.
 *
 * ## Features
 * - Checked, unchecked and indeterminate states
 * - Works in native forms through `name`
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <Label>
 *   <Checkbox checked={agreed} onCheckedChange={setAgreed} />
 *   I agree
 * </Label>
 * ```
 *
 * ### Props
 * - `checked`, `defaultChecked` - `boolean | 'indeterminate'`
 * - `onCheckedChange` - Called with the new state
 * - `disabled`, `required` - Native states (`boolean`)
 * - `name`, `value` - Form data (`value` defaults to `'on'`)
 * - `showIndicator`, `checkedIcon`, `indeterminateIcon` - Mark settings
 *
 * ### Returns
 * - A `<button role="checkbox">`; `ref` points to it
 */
export const Checkbox = forwardRef<
  ComponentRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, children, asChild, showIndicator = true, checkedIcon, indeterminateIcon, ...props }, ref) => (
  <CheckboxPrimitive.Root ref={ref} className={cn(styles.checkboxRoot, className)} asChild={asChild} {...props}>
    {asChild
      ? children
      : (showIndicator ? (
        <CheckboxIndicator checkedIcon={checkedIcon} indeterminateIcon={indeterminateIcon}>
          {children}
        </CheckboxIndicator>
      ) : children)}
  </CheckboxPrimitive.Root>
));

Checkbox.displayName = 'Checkbox';
