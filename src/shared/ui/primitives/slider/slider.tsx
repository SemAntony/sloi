import { Slider as SliderPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './slider.module.scss';

/**
 * `Slider` picks a number or a range by dragging. Compose it from a track, a range and thumbs.
 *
 * ## Features
 * - Pointer and keyboard control
 * - Several thumbs for ranges
 * - Add one `SliderThumb` per value
 *
 * ## Examples
 * ```tsx
 * <Slider value={volume} onValueChange={setVolume} max={100} step={1}>
 *   <SliderTrack>
 *     <SliderRange />
 *   </SliderTrack>
 *   <SliderThumb aria-label='Volume' />
 * </Slider>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue` - One number per thumb (`number[]`)
 * - `onValueChange`, `onValueCommit` - During and after a change
 * - `min`, `max`, `step` - Range (defaults `0`, `100`, `1`)
 * - `orientation`, `disabled`, `name` - Layout and form settings
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const Slider = forwardRef<
  ComponentRef<typeof SliderPrimitive.Root>,
  ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root ref={ref} className={cn(styles.sliderRoot, className)} {...props} />
));

Slider.displayName = 'Slider';
/**
 * `SliderRoot` is an alias of `Slider`.
 *
 * ## Features
 * - Add one `SliderThumb` per value
 *
 * ## Examples
 * ```tsx
 * <Slider value={volume} onValueChange={setVolume} max={100} step={1}>
 *   <SliderTrack>
 *     <SliderRange />
 *   </SliderTrack>
 *   <SliderThumb aria-label='Volume' />
 * </Slider>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue` - One number per thumb (`number[]`)
 * - `onValueChange`, `onValueCommit` - During and after a change
 * - `min`, `max`, `step` - Range (defaults `0`, `100`, `1`)
 * - `orientation`, `disabled`, `name` - Layout and form settings
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const SliderRoot = Slider;

/**
 * `SliderTrack` is the rail of a `Slider`.
 *
 * ## Features
 * - Contains `SliderRange`
 *
 * ## Examples
 * ```tsx
 * <Slider value={volume} onValueChange={setVolume} max={100} step={1}>
 *   <SliderTrack>
 *     <SliderRange />
 *   </SliderTrack>
 *   <SliderThumb aria-label='Volume' />
 * </Slider>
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
export const SliderTrack = forwardRef<
  ComponentRef<typeof SliderPrimitive.Track>,
  ComponentPropsWithoutRef<typeof SliderPrimitive.Track>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Track ref={ref} className={cn(styles.sliderTrack, className)} {...props} />
));

SliderTrack.displayName = 'SliderTrack';

/**
 * `SliderRange` is the filled part of the track.
 *
 * ## Features
 * - Place it inside `SliderTrack`
 *
 * ## Examples
 * ```tsx
 * <Slider value={volume} onValueChange={setVolume} max={100} step={1}>
 *   <SliderTrack>
 *     <SliderRange />
 *   </SliderTrack>
 *   <SliderThumb aria-label='Volume' />
 * </Slider>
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
export const SliderRange = forwardRef<
  ComponentRef<typeof SliderPrimitive.Range>,
  ComponentPropsWithoutRef<typeof SliderPrimitive.Range>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Range ref={ref} className={cn(styles.sliderRange, className)} {...props} />
));

SliderRange.displayName = 'SliderRange';

/**
 * `SliderThumb` is a draggable handle of a `Slider`. Give it an accessible name.
 *
 * ## Features
 * - Arrow, Page and Home/End keys
 *
 * ## Examples
 * ```tsx
 * <Slider value={volume} onValueChange={setVolume} max={100} step={1}>
 *   <SliderTrack>
 *     <SliderRange />
 *   </SliderTrack>
 *   <SliderThumb aria-label='Volume' />
 * </Slider>
 * ```
 *
 * ### Props
 * - Native `<span>` attributes
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<span role="slider">`; `ref` points to it
 */
export const SliderThumb = forwardRef<
  ComponentRef<typeof SliderPrimitive.Thumb>,
  ComponentPropsWithoutRef<typeof SliderPrimitive.Thumb>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Thumb ref={ref} className={cn(styles.sliderThumb, className)} {...props} />
));

SliderThumb.displayName = 'SliderThumb';
