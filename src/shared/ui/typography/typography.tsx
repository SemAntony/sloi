import { forwardRef, type ElementType, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn/cn';

/** Text style of {@link Typography}. */
export type TypographyVariant =
  | 'display-lg'
  | 'display-md'
  | 'heading-lg'
  | 'heading-md'
  | 'heading-sm'
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'caption';

/** Text color of {@link Typography}. */
export type TypographyTone = 'primary' | 'secondary' | 'muted';
/** Font weight of {@link Typography}. */
export type TypographyWeight = 'regular' | 'medium' | 'semibold' | 'bold';
/** Line height of {@link Typography}. */
export type TypographyLeading = 'tight' | 'normal' | 'relaxed';

const variantClassMap: Record<TypographyVariant, string> = {
  'display-lg': 'sloi-text-display-lg',
  'display-md': 'sloi-text-display-md',
  'heading-lg': 'sloi-text-heading-lg',
  'heading-md': 'sloi-text-heading-md',
  'heading-sm': 'sloi-text-heading-sm',
  'body-lg': 'sloi-text-body-lg',
  'body-md': 'sloi-text-body-md',
  'body-sm': 'sloi-text-body-sm',
  caption: 'sloi-text-caption'
};

const toneClassMap: Record<TypographyTone, string> = {
  primary: 'sloi-text-primary',
  secondary: 'sloi-text-secondary',
  muted: 'sloi-text-muted'
};

const weightClassMap: Record<TypographyWeight, string> = {
  regular: 'sloi-font-regular',
  medium: 'sloi-font-medium',
  semibold: 'sloi-font-semibold',
  bold: 'sloi-font-bold'
};

const leadingClassMap: Record<TypographyLeading, string> = {
  tight: 'sloi-leading-tight',
  normal: 'sloi-leading-normal',
  relaxed: 'sloi-leading-relaxed'
};

/**
 * Props of {@link Typography}.
 *
 * ### Props
 * - `as` - Element or component to render.
 * - `variant` - Text style, from `'display-lg'` to `'caption'`.
 * - `tone` - Text color: `'primary'`, `'secondary'` or `'muted'`.
 * - `weight` - Font weight: `'regular'`, `'medium'`, `'semibold'` or `'bold'`. Defaults to the weight of the variant.
 * - `leading` - Line height: `'tight'`, `'normal'` or `'relaxed'`. Defaults to that of the variant.
 * - `truncate` - Cuts the text to one line with an ellipsis.
 * - Common HTML attributes; element-specific ones such as `href` are not typed
 */
export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  /**
   * Element or component to render.
   * @default 'p'
   */
  as?: ElementType;
  /**
   * Text style, from `'display-lg'` to `'caption'`.
   * @default 'body-md'
   */
  variant?: TypographyVariant;
  /**
   * Text color: `'primary'`, `'secondary'` or `'muted'`.
   * @default 'primary'
   */
  tone?: TypographyTone;
  /**
   * Font weight: `'regular'`, `'medium'`, `'semibold'` or `'bold'`. Defaults to the weight of the variant.
   */
  weight?: TypographyWeight;
  /**
   * Line height: `'tight'`, `'normal'` or `'relaxed'`. Defaults to that of the variant.
   */
  leading?: TypographyLeading;
  /**
   * Cuts the text to one line with an ellipsis.
   * @default false
   */
  truncate?: boolean;
}

/**
 * `Typography` renders text in one of the design system text styles.
 *
 * ## Features
 * - Nine text variants and three tones
 * - Weight, line height and truncation overrides
 * - Any element through `as`, independent of the visual style
 *
 * ## Examples
 * ```tsx
 * <Typography as='h1' variant='heading-lg'>
 *   Settings
 * </Typography>
 * <Typography tone='muted' truncate>
 *   Last saved a minute ago
 * </Typography>
 * ```
 *
 * ### Props
 * - `as` - Element or component to render.
 * - `variant` - Text style, from `'display-lg'` to `'caption'`.
 * - `tone` - Text color: `'primary'`, `'secondary'` or `'muted'`.
 * - `weight` - Font weight: `'regular'`, `'medium'`, `'semibold'` or `'bold'`. Defaults to the weight of the variant.
 * - `leading` - Line height: `'tight'`, `'normal'` or `'relaxed'`. Defaults to that of the variant.
 * - `truncate` - Cuts the text to one line with an ellipsis.
 * - Common HTML attributes; element-specific ones such as `href` are not typed
 *
 * ### Returns
 * - A `<p>` or the element from `as`; `ref` points to it
 */
export const Typography = forwardRef<HTMLElement, TypographyProps>(
  (
    {
      as: Component = 'p',
      variant = 'body-md',
      tone = 'primary',
      weight,
      leading,
      truncate = false,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <Component
        ref={ref}
        className={cn(
          'sloi-typography',
          variantClassMap[variant],
          toneClassMap[tone],
          weight ? weightClassMap[weight] : undefined,
          leading ? leadingClassMap[leading] : undefined,
          truncate && 'sloi-truncate',
          className
        )}
        {...props}
      />
    );
  }
);

Typography.displayName = 'Typography';
