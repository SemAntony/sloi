import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn/cn';
import styles from './badge.module.scss';

/** Semantic color of a {@link Badge}. */
export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';
/** Fill style of a {@link Badge}. */
export type BadgeAppearance = 'subtle' | 'solid';
/** Size of a {@link Badge}. */
export type BadgeSize = 'sm' | 'md';

const toneClassMap: Record<BadgeTone, string> = {
  neutral: styles.toneNeutral,
  info: styles.toneInfo,
  success: styles.toneSuccess,
  warning: styles.toneWarning,
  danger: styles.toneDanger
};

const appearanceClassMap: Record<BadgeAppearance, string> = {
  subtle: styles.appearanceSubtle,
  solid: styles.appearanceSolid
};

const sizeClassMap: Record<BadgeSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd
};

/**
 * Props of {@link Badge}.
 *
 * ### Props
 * - `tone` - Semantic color: `'neutral'`, `'info'`, `'success'`, `'warning'` or `'danger'`.
 * - `appearance` - Fill style: `'subtle'` or `'solid'`.
 * - `size` - Size: `'sm'` or `'md'`.
 * - Native `<span>` attributes
 */
export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /**
   * Semantic color: `'neutral'`, `'info'`, `'success'`, `'warning'` or `'danger'`.
   * @default 'neutral'
   */
  tone?: BadgeTone;
  /**
   * Fill style: `'subtle'` or `'solid'`.
   * @default 'subtle'
   */
  appearance?: BadgeAppearance;
  /**
   * Size: `'sm'` or `'md'`.
   * @default 'md'
   */
  size?: BadgeSize;
};

/**
 * `Badge` is a short label for a status, category or count.
 *
 * ## Features
 * - Five tones, two appearances and two sizes
 * - `data-tone` attribute for styling and tests
 *
 * ## Examples
 * ```tsx
 * <Badge tone='success' appearance='solid'>Active</Badge>
 * ```
 *
 * ### Props
 * - `tone` - Semantic color: `'neutral'`, `'info'`, `'success'`, `'warning'` or `'danger'`.
 * - `appearance` - Fill style: `'subtle'` or `'solid'`.
 * - `size` - Size: `'sm'` or `'md'`.
 * - Native `<span>` attributes
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, tone = 'neutral', appearance = 'subtle', size = 'md', ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        styles.root,
        toneClassMap[tone],
        appearanceClassMap[appearance],
        sizeClassMap[size],
        className
      )}
      data-tone={tone}
      {...props}
    />
  )
);

Badge.displayName = 'Badge';
