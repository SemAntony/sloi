import type { ComponentProps, HTMLAttributes } from 'react';
import { cn } from '../../../lib/cn/cn';
import { Icon, IconCheck, IconChevronDown, IconChevronRight, IconChevronUp } from '../../icon';
import styles from './common.module.scss';

type GlyphProps = HTMLAttributes<HTMLSpanElement>;
type IconGlyph = ComponentProps<typeof Icon>['icon'];

/**
 * Decorative indicator icon of the primitives. Its size follows the `font-size` of the parent (svg = 1em),
 * so the `.chevron` and `.checkIcon` styles keep working.
 */
const createGlyph = (icon: IconGlyph, displayName: string) => {
  const Glyph = ({ className, ...props }: GlyphProps) => (
    <span aria-hidden {...props} className={cn(styles.glyph, className)}>
      <Icon icon={icon} />
    </span>
  );
  Glyph.displayName = displayName;
  return Glyph;
};

/** The curated icon set has no dot, so this is a plain svg circle without lucide. */
export const DotIcon = ({ className, ...props }: GlyphProps) => (
  <span aria-hidden {...props} className={cn(styles.glyph, className)}>
    <svg viewBox='0 0 8 8' focusable='false'>
      <circle cx='4' cy='4' r='2' fill='currentColor' />
    </svg>
  </span>
);

export const ChevronDownIcon = createGlyph(IconChevronDown, 'ChevronDownIcon');
export const ChevronUpIcon = createGlyph(IconChevronUp, 'ChevronUpIcon');
export const ChevronRightIcon = createGlyph(IconChevronRight, 'ChevronRightIcon');
export const CheckIcon = createGlyph(IconCheck, 'CheckIcon');
