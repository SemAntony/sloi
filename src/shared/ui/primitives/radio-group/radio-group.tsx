import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ReactNode } from 'react';
import { cn } from '../../../lib/cn/cn';
import { DotIcon } from '../_internal/common';
import styles from './radio-group.module.scss';

/**
 * `RadioGroup` lets the user pick one option of a set.
 *
 * ## Features
 * - Arrow key navigation
 * - Works in native forms through `name`
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <RadioGroup value={plan} onValueChange={setPlan} aria-label='Plan'>
 *   <Label>
 *     <RadioGroupItem value='free' />
 *     Free
 *   </Label>
 *   <Label>
 *     <RadioGroupItem value='pro' />
 *     Pro
 *   </Label>
 * </RadioGroup>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue` - Selected value (`string`)
 * - `onValueChange` - Called with the new value
 * - `name`, `required`, `disabled` - Form settings
 * - `orientation`, `loop` - Keyboard navigation
 *
 * ### Returns
 * - A `<div role="radiogroup">`; `ref` points to it
 */
export const RadioGroup = forwardRef<
  ComponentRef<typeof RadioGroupPrimitive.Root>,
  ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Root ref={ref} className={cn(styles.radioGroupRoot, className)} {...props} />
));

RadioGroup.displayName = 'RadioGroup';
/**
 * `RadioGroupRoot` is an alias of `RadioGroup`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <RadioGroup value={plan} onValueChange={setPlan} aria-label='Plan'>
 *   <Label>
 *     <RadioGroupItem value='free' />
 *     Free
 *   </Label>
 *   <Label>
 *     <RadioGroupItem value='pro' />
 *     Pro
 *   </Label>
 * </RadioGroup>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue` - Selected value (`string`)
 * - `onValueChange` - Called with the new value
 * - `name`, `required`, `disabled` - Form settings
 * - `orientation`, `loop` - Keyboard navigation
 *
 * ### Returns
 * - A `<div role="radiogroup">`; `ref` points to it
 */
export const RadioGroupRoot = RadioGroup;

/**
 * `RadioGroupIndicator` is the mark of a selected radio. `RadioGroupItem` already includes it.
 *
 * ## Features
 * - Rendered only while the item is selected
 *
 * ## Examples
 * ```tsx
 * <RadioGroup aria-label='Plan'>
 *   <RadioGroupItem value='free' showIndicator={false} aria-label='Free' asChild>
 *     <button>
 *       <RadioGroupIndicator>*</RadioGroupIndicator>
 *     </button>
 *   </RadioGroupItem>
 * </RadioGroup>
 * ```
 *
 * ### Props
 * - `forceMount` - Keep it mounted (`true`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<span>` while selected, otherwise nothing
 */
export const RadioGroupIndicator = forwardRef<
  ComponentRef<typeof RadioGroupPrimitive.Indicator>,
  ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Indicator>
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Indicator
    ref={ref}
    className={cn(styles.radioIndicator, className)}
    {...props}
  />
));

RadioGroupIndicator.displayName = 'RadioGroupIndicator';

/**
 * Props of {@link RadioGroupItem}.
 *
 * ### Props
 * - `indicator` - Mark shown when selected. `children` is used when it is not set.
 * - `showIndicator` - Renders the mark.
 * - Radix `RadioGroup.Item` props such as `value` and `disabled`
 */
export type RadioGroupItemProps = ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> & {
  /**
   * Mark shown when selected. `children` is used when it is not set.
   */
  indicator?: ReactNode;
  /**
   * Renders the mark.
   * @default true
   */
  showIndicator?: boolean;
};

/**
 * `RadioGroupItem` is one radio button. Its `children` replace the mark, so put the text label outside.
 *
 * ## Features
 * - Built-in dot mark that can be replaced
 *
 * ## Examples
 * ```tsx
 * <RadioGroup value={plan} onValueChange={setPlan} aria-label='Plan'>
 *   <Label>
 *     <RadioGroupItem value='free' />
 *     Free
 *   </Label>
 *   <Label>
 *     <RadioGroupItem value='pro' />
 *     Pro
 *   </Label>
 * </RadioGroup>
 * ```
 *
 * ### Props
 * - `value` - Value of the option (`string`, required)
 * - `disabled` - Disables the item (`boolean`)
 * - `indicator`, `showIndicator` - Mark settings
 * - `asChild` - Use the child element; no mark is added
 *
 * ### Returns
 * - A `<button role="radio">`; `ref` points to it
 */
export const RadioGroupItem = forwardRef<
  ComponentRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(({ className, children, indicator, showIndicator = true, asChild, ...props }, ref) => (
  <RadioGroupPrimitive.Item
    ref={ref}
    className={cn(styles.radioItem, className)}
    asChild={asChild}
    {...props}
  >
    {asChild
      ? children
      : (
        <>
          {showIndicator && (
            <RadioGroupIndicator>
              {indicator ?? children ?? <DotIcon />}
            </RadioGroupIndicator>
          )}
        </>
      )}
  </RadioGroupPrimitive.Item>
));

RadioGroupItem.displayName = 'RadioGroupItem';
