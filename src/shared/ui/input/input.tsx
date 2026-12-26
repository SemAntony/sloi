import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/cn/cn';
import { useFieldControl } from '../../lib/field/field-context';
import styles from './input.module.scss';

/**
 * Props of {@link Input}.
 *
 * ### Props
 * - `invalid` - Marks the control as invalid. A surrounding `Field` with an error does it too.
 * - Native `<input>` attributes (`type` defaults to `'text'`)
 */
export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  /**
   * Marks the control as invalid. A surrounding `Field` with an error does it too.
   * @default false
   */
  invalid?: boolean;
};

/**
 * `Input` is a styled single-line text field.
 *
 * ## Features
 * - Takes id, description, invalid, required and disabled state from a surrounding `Field`
 * - Controlled or uncontrolled, like a native input
 *
 * ## Examples
 * ```tsx
 * <Field label='Email' error={error}>
 *   <Input type='email' value={email} onChange={(event) => setEmail(event.target.value)} />
 * </Field>
 * ```
 *
 * ### Props
 * - `invalid` - Marks the control as invalid. A surrounding `Field` with an error does it too.
 * - Native `<input>` attributes (`type` defaults to `'text'`)
 *
 * ### Returns
 * - An `<input>`; `ref` points to it
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid = false, type = 'text', ...props }, ref) => {
    const field = useFieldControl({
      id: props.id,
      describedBy: props['aria-describedby'],
      invalid,
      disabled: props.disabled
    });

    return (
      <input
        ref={ref}
        type={type}
        className={cn(styles.input, className)}
        data-invalid={field.invalid ? '' : undefined}
        {...props}
        {...field.attributes}
        aria-invalid={field.invalid || props['aria-invalid']}
      />
    );
  }
);

Input.displayName = 'Input';
