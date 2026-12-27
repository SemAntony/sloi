import { forwardRef, type SVGProps } from 'react';
import { type LucideIcon } from 'lucide-react';
import { AccessibleIcon } from '../primitives/utilities';
import { cn } from '../../lib/cn/cn';
import styles from './icon.module.scss';

/** Icon size: 16, 20 or 24 px. */
export type IconSize = 'sm' | 'md' | 'lg';
/** Icon color; `current` inherits the text color. */
export type IconTone =
  | 'current'
  | 'primary'
  | 'secondary'
  | 'muted'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

const sizeMap: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24
};

const sizeClassMap: Record<IconSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg
};

const toneClassMap: Record<IconTone, string> = {
  current: styles.toneCurrent,
  primary: styles.tonePrimary,
  secondary: styles.toneSecondary,
  muted: styles.toneMuted,
  info: styles.toneInfo,
  success: styles.toneSuccess,
  warning: styles.toneWarning,
  danger: styles.toneDanger
};

type DecorativeIconProps = {
  /**
   * `true` hides the icon from assistive technology; `false` requires `label`.
   * @default true
   */
  decorative?: true;
  /**
   * Accessible name, only with `decorative={false}`.
   */
  label?: never;
};

type LabeledIconProps = {
  /**
   * `true` hides the icon from assistive technology; `false` requires `label`.
   * @default true
   */
  decorative: false;
  /**
   * Accessible name, only with `decorative={false}`.
   */
  label: string;
};

type IconBaseProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  /**
   * Icon component to draw, for example `IconPlus`.
   */
  icon: LucideIcon;
  /**
   * `'sm'`, `'md'` or `'lg'`.
   * @default 'md'
   */
  size?: IconSize;
  /**
   * Color of the icon.
   * @default 'current'
   */
  tone?: IconTone;
};

/**
 * Props of {@link Icon}.
 *
 * ### Props
 * - `icon` - Icon component to draw, for example `IconPlus`.
 * - `size` - `'sm'`, `'md'` or `'lg'`.
 * - `tone` - Color of the icon.
 * - `decorative` - `true` hides the icon from assistive technology; `false` requires `label`.
 * - `label` - Accessible name, only with `decorative={false}`.
 * - Other `<svg>` attributes (`strokeWidth` defaults to `1.8`)
 */
export type IconProps = IconBaseProps & (DecorativeIconProps | LabeledIconProps);

/**
 * `Icon` draws a library icon with design system sizes and colors.
 *
 * ## Features
 * - Three sizes and eight tones
 * - Decorative by default, or named for screen readers
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconPlus} size='sm' />
 * <Icon icon={IconAlertTriangle} tone='warning' decorative={false} label='Warning' />
 * ```
 *
 * ### Props
 * - `icon` - Icon component to draw, for example `IconPlus`.
 * - `size` - `'sm'`, `'md'` or `'lg'`.
 * - `tone` - Color of the icon.
 * - `decorative` - `true` hides the icon from assistive technology; `false` requires `label`.
 * - `label` - Accessible name, only with `decorative={false}`.
 * - Other `<svg>` attributes (`strokeWidth` defaults to `1.8`)
 *
 * ### Returns
 * - An `<svg>` (with hidden text when labelled); `ref` points to the `<svg>`
 */
export const Icon = forwardRef<SVGSVGElement, IconProps>(
  (
    {
      icon: IconGlyph,
      size = 'md',
      tone = 'current',
      decorative = true,
      label,
      className,
      strokeWidth = 1.8,
      ...props
    },
    ref
  ) => {
    if (!decorative && !label) {
      // Runtime safety for non-TypeScript consumers.
      console.error('Icon: `label` is required when `decorative` is false.');
    }

    const iconNode = (
      <IconGlyph
        ref={ref}
        size={sizeMap[size]}
        strokeWidth={strokeWidth}
        className={cn(styles.root, sizeClassMap[size], toneClassMap[tone], className)}
        data-size={size}
        data-tone={tone}
        {...(decorative ? { 'aria-hidden': true, focusable: false } : {})}
        {...props}
      />
    );

    if (decorative) {
      return iconNode;
    }

    return <AccessibleIcon label={label ?? ''}>{iconNode}</AccessibleIcon>;
  }
);

Icon.displayName = 'Icon';
