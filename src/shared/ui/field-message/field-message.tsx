import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn/cn';
import styles from './field-message.module.scss';

/** Tone of a {@link FieldMessage}. */
export type FieldMessageTone = 'default' | 'error' | 'success';

/**
 * Props of {@link FieldMessage}.
 *
 * ### Props
 * - `tone` - Visual tone: `'default'`, `'error'` or `'success'`.
 * - Native `<p>` attributes
 */
export type FieldMessageProps = HTMLAttributes<HTMLParagraphElement> & {
  /**
   * Visual tone: `'default'`, `'error'` or `'success'`.
   * @default 'default'
   */
  tone?: FieldMessageTone;
};

/**
 * `FieldMessage` is a short hint, error or success text for a form control. `Field` renders it for `hint` and `error`.
 *
 * ## Features
 * - Three tones
 * - Uses `role="alert"` for the error tone, so it is announced
 *
 * ## Examples
 * ```tsx
 * <FieldMessage tone='success'>Saved</FieldMessage>
 * ```
 *
 * ### Props
 * - `tone` - Visual tone: `'default'`, `'error'` or `'success'`.
 * - Native `<p>` attributes
 *
 * ### Returns
 * - A `<p>`; `ref` points to it
 */
export const FieldMessage = forwardRef<HTMLParagraphElement, FieldMessageProps>(
  ({ className, tone = 'default', role, ...props }, ref) => (
    <p
      ref={ref}
      role={tone === 'error' ? role ?? 'alert' : role}
      className={cn(styles.message, styles[`tone${tone[0].toUpperCase()}${tone.slice(1)}`], className)}
      data-tone={tone}
      {...props}
    />
  )
);

FieldMessage.displayName = 'FieldMessage';
