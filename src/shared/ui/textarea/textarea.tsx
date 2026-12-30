import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '../../lib/cn/cn';
import { useFieldControl } from '../../lib/field/field-context';
import styles from './textarea.module.scss';

/**
 * Props of {@link Textarea}.
 *
 * ### Props
 * - `invalid` - Marks the control as invalid. A surrounding `Field` with an error does it too.
 * - Native `<textarea>` attributes (`rows` defaults to `4`)
 */
export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  /**
   * Marks the control as invalid. A surrounding `Field` with an error does it too.
   * @default false
   */
  invalid?: boolean;
};

/**
 * `Textarea` is a styled multi-line text field.
 *
 * ## Features
 * - Takes id, description, invalid, required and disabled state from a surrounding `Field`
 * - Controlled or uncontrolled, like a native textarea
 *
 * ## Examples
 * ```tsx
 * <Field label='Comment' hint='Up to 500 characters'>
 *   <Textarea maxLength={500} />
 * </Field>
 * ```
 *
 * ### Props
 * - `invalid` - Marks the control as invalid. A surrounding `Field` with an error does it too.
 * - Native `<textarea>` attributes (`rows` defaults to `4`)
 *
 * ### Returns
 * - A `<textarea>`; `ref` points to it
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid = false, rows = 4, ...props }, ref) => {
    const field = useFieldControl({
      id: props.id,
      describedBy: props['aria-describedby'],
      invalid,
      disabled: props.disabled
    });

    return (
      <textarea
        ref={ref}
        rows={rows}
        className={cn(styles.textarea, className)}
        data-invalid={field.invalid ? '' : undefined}
        {...props}
        {...field.attributes}
        aria-invalid={field.invalid || props['aria-invalid']}
      />
    );
  }
);

Textarea.displayName = 'Textarea';
