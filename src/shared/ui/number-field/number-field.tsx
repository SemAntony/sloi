import {
  forwardRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes
} from 'react';
import { cn } from '../../lib/cn/cn';
import { useFieldControl } from '../../lib/field/field-context';
import styles from './number-field.module.scss';

function decimalPlaces(value: number): number {
  const [mantissa, exponent] = String(value).split('e-');
  const fraction = mantissa.split('.')[1]?.length ?? 0;
  return fraction + (exponent ? Number(exponent) : 0);
}

/** Removes the floating point error of a step: 0.2 + 0.1 = 0.30000000000000004 becomes 0.3. */
function roundToPrecision(result: number, start: number, step: number): number {
  const places = Math.min(Math.max(decimalPlaces(start), decimalPlaces(step)), 20);
  return Number(result.toFixed(places));
}

/**
 * Props of {@link NumberField}.
 *
 * ### Props
 * - `value` - Controlled value (`number`). Passing the prop, even as `undefined`, makes the component controlled.
 * - `defaultValue` - Initial value when uncontrolled (`number`).
 * - `onValueChange` - Called with the number, or `undefined` when the input is empty.
 * - `onChange` - Native change event of the input. Not called by the stepper buttons.
 * - `invalid` - Marks the control as invalid. A surrounding `Field` with an error does it too.
 * - `showStepper` - Shows the decrease and increase buttons.
 * - Other `<input>` attributes except `type`, including `min`, `max` and `step` (`step` defaults to `1`); `className` goes to the wrapper
 */
export type NumberFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'defaultValue' | 'onChange'
> & {
  /**
   * Controlled value (`number`). Passing the prop, even as `undefined`, makes the component controlled.
   */
  value?: number;
  /**
   * Initial value when uncontrolled (`number`).
   */
  defaultValue?: number;
  /**
   * Called with the number, or `undefined` when the input is empty.
   */
  onValueChange?: (value: number | undefined) => void;
  /**
   * Native change event of the input. Not called by the stepper buttons.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /**
   * Marks the control as invalid. A surrounding `Field` with an error does it too.
   * @default false
   */
  invalid?: boolean;
  /**
   * Shows the decrease and increase buttons.
   * @default true
   */
  showStepper?: boolean;
};

/**
 * `NumberField` is a numeric input with optional stepper buttons.
 *
 * ## Features
 * - Clamps the value to numeric `min` and `max` on blur and when stepping
 * - Avoids floating point noise when stepping (`0.2 + 0.1` gives `0.3`)
 * - Takes id, description, invalid, required and disabled state from a surrounding `Field`
 *
 * ## Examples
 * ```tsx
 * <Field label='Quantity'>
 *   <NumberField min={0} max={10} value={quantity} onValueChange={setQuantity} />
 * </Field>
 * ```
 *
 * ### Props
 * - `value` - Controlled value (`number`). Passing the prop, even as `undefined`, makes the component controlled.
 * - `defaultValue` - Initial value when uncontrolled (`number`).
 * - `onValueChange` - Called with the number, or `undefined` when the input is empty.
 * - `onChange` - Native change event of the input. Not called by the stepper buttons.
 * - `invalid` - Marks the control as invalid. A surrounding `Field` with an error does it too.
 * - `showStepper` - Shows the decrease and increase buttons.
 * - Other `<input>` attributes except `type`, including `min`, `max` and `step` (`step` defaults to `1`); `className` goes to the wrapper
 *
 * ### Returns
 * - A `<div>` with `<input type="number">` and the buttons; `ref` points to the `<input>`
 */
export const NumberField = forwardRef<HTMLInputElement, NumberFieldProps>((rawProps, ref) => {
  const {
    className,
    value,
    defaultValue,
    onValueChange,
    onChange,
    invalid: invalidProp = false,
    disabled: disabledProp = false,
    showStepper = true,
    min,
    max,
    step = 1,
    onBlur,
    ...props
  } = rawProps;
  const isControlled = Object.prototype.hasOwnProperty.call(rawProps, 'value');
    const field = useFieldControl({
      id: props.id,
      describedBy: props['aria-describedby'],
      invalid: invalidProp,
      disabled: disabledProp
    });
    const invalid = field.invalid;
    const disabled = field.disabled;
    const [internalValue, setInternalValue] = useState<number | undefined>(defaultValue);
    const currentValue = isControlled ? value : internalValue;
    // Text being typed. Kept apart from the value so `min` and `max` do not rewrite it mid-typing;
    // it is shown only while the value is still the one it was typed against.
    const [draft, setDraft] = useState<{ text: string; value: number | undefined } | null>(null);
    const shownDraft = draft && Object.is(draft.value, currentValue) ? draft.text : null;
    const numericStep = typeof step === 'number' ? step : Number(step) || 1;

    const applyValue = (nextValue: number | undefined) => {
      if (!isControlled) {
        setInternalValue(nextValue);
      }
      onValueChange?.(nextValue);
    };

    const clampValue = (nextValue: number) => {
      const minNumber = typeof min === 'number' ? min : undefined;
      const maxNumber = typeof max === 'number' ? max : undefined;
      if (minNumber !== undefined && nextValue < minNumber) {
        return minNumber;
      }
      if (maxNumber !== undefined && nextValue > maxNumber) {
        return maxNumber;
      }
      return nextValue;
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      const rawValue = event.target.value;
      if (rawValue === '') {
        setDraft({ text: rawValue, value: undefined });
        applyValue(undefined);
        onChange?.(event);
        return;
      }

      const nextValue = Number(rawValue);
      if (Number.isNaN(nextValue)) {
        onChange?.(event);
        return;
      }

      // An out-of-range number may be the start of a valid one, so it is not reported yet.
      const inRange = clampValue(nextValue) === nextValue;
      setDraft({ text: rawValue, value: inRange ? nextValue : currentValue });
      if (inRange) {
        applyValue(nextValue);
      }
      onChange?.(event);
    };

    const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
      if (shownDraft !== null && shownDraft !== '') {
        const typed = Number(shownDraft);
        const clamped = clampValue(typed);
        if (clamped !== typed) {
          applyValue(clamped);
        }
      }
      setDraft(null);
      onBlur?.(event);
    };

    const handleStep = (direction: 1 | -1) => {
      if (disabled) {
        return;
      }
      const startValue =
        currentValue ?? (typeof min === 'number' ? min : direction > 0 ? 0 : numericStep);
      const nextValue = clampValue(roundToPrecision(startValue + numericStep * direction, startValue, numericStep));
      setDraft(null);
      applyValue(nextValue);
    };

    return (
      <div className={cn(styles.root, className)} data-invalid={invalid ? '' : undefined}>
        <input
          ref={ref}
          type='number'
          value={shownDraft ?? currentValue ?? ''}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          className={styles.input}
          onChange={handleChange}
          onBlur={handleBlur}
          {...props}
          {...field.attributes}
          aria-invalid={invalid || props['aria-invalid']}
        />
        {showStepper ? (
          <div className={styles.stepper}>
            <button
              type='button'
              className={styles.stepButton}
              aria-label='Decrease value'
              onClick={() => handleStep(-1)}
              disabled={disabled}
            >
              -
            </button>
            <button
              type='button'
              className={styles.stepButton}
              aria-label='Increase value'
              onClick={() => handleStep(1)}
              disabled={disabled}
            >
              +
            </button>
          </div>
        ) : null}
      </div>
    );
  });

NumberField.displayName = 'NumberField';
