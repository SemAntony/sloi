import {
  forwardRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes
} from 'react';
import { cn } from '../../lib/cn/cn';
import { useFieldControl } from '../../lib/field/field-context';
import styles from './phone-field.module.scss';

/**
 * Props of {@link PhoneField}.
 *
 * ### Props
 * - `value` - Controlled value (`string`). Passing the prop, even as `undefined`, makes the component controlled.
 * - `defaultValue` - Initial value when uncontrolled (`string`).
 * - `onValueChange` - Called with the new text.
 * - `onChange` - Native change event.
 * - `invalid` - Marks the control as invalid. A surrounding `Field` with an error does it too.
 * - Other `<input>` attributes except `type` (`placeholder` defaults to `'+1 (555) 123-4567'`, `autoComplete` to `'tel'`)
 */
export type PhoneFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'defaultValue' | 'onChange'
> & {
  /**
   * Controlled value (`string`). Passing the prop, even as `undefined`, makes the component controlled.
   */
  value?: string;
  /**
   * Initial value when uncontrolled (`string`).
   */
  defaultValue?: string;
  /**
   * Called with the new text.
   */
  onValueChange?: (value: string) => void;
  /**
   * Native change event.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /**
   * Marks the control as invalid. A surrounding `Field` with an error does it too.
   * @default false
   */
  invalid?: boolean;
};

/**
 * `PhoneField` is a telephone input with the phone keyboard and autofill. It does not format or validate the number.
 *
 * ## Features
 * - Takes id, description, invalid, required and disabled state from a surrounding `Field`
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <Field label='Phone'>
 *   <PhoneField value={phone} onValueChange={setPhone} />
 * </Field>
 * ```
 *
 * ### Props
 * - `value` - Controlled value (`string`). Passing the prop, even as `undefined`, makes the component controlled.
 * - `defaultValue` - Initial value when uncontrolled (`string`).
 * - `onValueChange` - Called with the new text.
 * - `onChange` - Native change event.
 * - `invalid` - Marks the control as invalid. A surrounding `Field` with an error does it too.
 * - Other `<input>` attributes except `type` (`placeholder` defaults to `'+1 (555) 123-4567'`, `autoComplete` to `'tel'`)
 *
 * ### Returns
 * - An `<input type="tel">`; `ref` points to it
 */
export const PhoneField = forwardRef<HTMLInputElement, PhoneFieldProps>((rawProps, ref) => {
  const {
    className,
    value,
    defaultValue = '',
    onValueChange,
    onChange,
    invalid: invalidProp = false,
    placeholder = '+1 (555) 123-4567',
    autoComplete = 'tel',
    ...props
  } = rawProps;
  const isControlled = Object.prototype.hasOwnProperty.call(rawProps, 'value');
    const field = useFieldControl({
      id: props.id,
      describedBy: props['aria-describedby'],
      invalid: invalidProp,
      disabled: props.disabled
    });
    const invalid = field.invalid;
    const [internalValue, setInternalValue] = useState(defaultValue);
    const currentValue = isControlled ? value ?? '' : internalValue;

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      const nextValue = event.target.value;
      if (!isControlled) {
        setInternalValue(nextValue);
      }
      onValueChange?.(nextValue);
      onChange?.(event);
    };

    return (
      <input
        ref={ref}
        type='tel'
        inputMode='tel'
        autoComplete={autoComplete}
        value={currentValue}
        placeholder={placeholder}
        className={cn(styles.phoneField, className)}
        data-invalid={invalid ? '' : undefined}
        onChange={handleChange}
        {...props}
        {...field.attributes}
        aria-invalid={invalid || props['aria-invalid']}
      />
    );
  });

PhoneField.displayName = 'PhoneField';
