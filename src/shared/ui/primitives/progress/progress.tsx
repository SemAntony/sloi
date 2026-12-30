import { Progress as ProgressPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './progress.module.scss';

/**
 * `Progress` shows how much of a task is done.
 *
 * ## Features
 * - Determinate and indeterminate states
 * - The indicator is moved by your `style`, see the example
 *
 * ## Examples
 * ```tsx
 * <Progress value={40} aria-label='Upload'>
 *   <ProgressIndicator style={{ transform: 'translateX(-60%)' }} />
 * </Progress>
 * ```
 *
 * ### Props
 * - `value` - Current value (`number`), `null` for an unknown amount
 * - `max` - Largest value (`number`, defaults to `100`)
 * - `getValueLabel` - Builds the text read by screen readers
 *
 * ### Returns
 * - A `<div role="progressbar">`; `ref` points to it
 */
export const Progress = forwardRef<
  ComponentRef<typeof ProgressPrimitive.Root>,
  ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, ...props }, ref) => (
  <ProgressPrimitive.Root ref={ref} className={cn(styles.progressRoot, className)} {...props} />
));

Progress.displayName = 'Progress';
/**
 * `ProgressRoot` is an alias of `Progress`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <ProgressRoot value={40} aria-label='Upload'>
 *   <ProgressIndicator style={{ transform: 'translateX(-60%)' }} />
 * </ProgressRoot>
 * ```
 *
 * ### Props
 * - `value` - Current value (`number`), `null` for an unknown amount
 * - `max` - Largest value (`number`, defaults to `100`)
 * - `getValueLabel` - Builds the text read by screen readers
 *
 * ### Returns
 * - A `<div role="progressbar">`; `ref` points to it
 */
export const ProgressRoot = Progress;

/**
 * `ProgressIndicator` is the filled bar. Move it with a `transform` that matches the value.
 *
 * ## Features
 * - Animates when `value` is `null`
 *
 * ## Examples
 * ```tsx
 * <Progress value={40} aria-label='Upload'>
 *   <ProgressIndicator style={{ transform: 'translateX(-60%)' }} />
 * </Progress>
 * ```
 *
 * ### Props
 * - `style` - Set `translateX` from the value
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const ProgressIndicator = forwardRef<
  ComponentRef<typeof ProgressPrimitive.Indicator>,
  ComponentPropsWithoutRef<typeof ProgressPrimitive.Indicator>
>(({ className, ...props }, ref) => (
  <ProgressPrimitive.Indicator
    ref={ref}
    className={cn(styles.progressIndicator, className)}
    {...props}
  />
));

ProgressIndicator.displayName = 'ProgressIndicator';
