import { Label as LabelPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './label.module.scss';

/**
 * `Label` is a styled label for a form control.
 *
 * ## Features
 * - Clicking it focuses the control
 * - Double click does not select the text
 *
 * ## Examples
 * ```tsx
 * <Label htmlFor='name'>Name</Label>
 * <Input id='name' />
 * ```
 *
 * ### Props
 * - `htmlFor` - Id of the control (`string`)
 * - Native `<label>` attributes
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<label>`; `ref` points to it
 */
export const Label = forwardRef<
  ComponentRef<typeof LabelPrimitive.Root>,
  ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root ref={ref} className={cn(styles.label, className)} {...props} />
));

Label.displayName = 'Label';

/**
 * `LabelRoot` is an alias of `Label`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <Label htmlFor='name'>Name</Label>
 * <Input id='name' />
 * ```
 *
 * ### Props
 * - Same as `Label`
 *
 * ### Returns
 * - A `<label>`; `ref` points to it
 */
export const LabelRoot = Label;
