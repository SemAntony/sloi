import { forwardRef, type HTMLAttributes, type CSSProperties } from 'react';
import { cn } from '../../lib/cn/cn';
import styles from './skeleton.module.scss';

/** Shape of a {@link Skeleton}. */
export type SkeletonShape = 'text' | 'rect' | 'circle';

/**
 * Props of {@link Skeleton}.
 *
 * ### Props
 * - `shape` - Placeholder shape: `'text'`, `'rect'` or `'circle'`.
 * - `animated` - Shimmer animation.
 * - `width` - CSS width. Overrides the width of the shape.
 * - `height` - CSS height. Overrides the height of the shape.
 * - Native `<div>` attributes
 */
export type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Placeholder shape: `'text'`, `'rect'` or `'circle'`.
   * @default 'text'
   */
  shape?: SkeletonShape;
  /**
   * Shimmer animation.
   * @default true
   */
  animated?: boolean;
  /**
   * CSS width. Overrides the width of the shape.
   */
  width?: CSSProperties['width'];
  /**
   * CSS height. Overrides the height of the shape.
   */
  height?: CSSProperties['height'];
};

/**
 * `Skeleton` is a placeholder shown while content is loading.
 *
 * ## Features
 * - Text, rectangle and circle shapes
 * - Optional shimmer animation
 * - Hidden from assistive technology, so announce loading on the container
 *
 * ## Examples
 * ```tsx
 * <div aria-busy='true'>
 *   <Skeleton shape='circle' />
 *   <Skeleton width='60%' />
 *   <Skeleton shape='rect' height={120} />
 * </div>
 * ```
 *
 * ### Props
 * - `shape` - Placeholder shape: `'text'`, `'rect'` or `'circle'`.
 * - `animated` - Shimmer animation.
 * - `width` - CSS width. Overrides the width of the shape.
 * - `height` - CSS height. Overrides the height of the shape.
 * - Native `<div>` attributes
 *
 * ### Returns
 * - An `aria-hidden` `<div>`; `ref` points to it
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, shape = 'text', animated = true, width, height, style, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(styles.root, styles[`shape${shape[0].toUpperCase()}${shape.slice(1)}`], animated && styles.animated, className)}
      style={{ width, height, ...style }}
      aria-hidden
      {...props}
    />
  )
);

Skeleton.displayName = 'Skeleton';
