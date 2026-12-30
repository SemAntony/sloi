import {
  forwardRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type KeyboardEvent
} from 'react';
import { cn } from '../../lib/cn/cn';
import { useFieldControl } from '../../lib/field/field-context';
import styles from './search-input.module.scss';

/**
 * Props of {@link SearchInput}.
 *
 * ### Props
 * - `value` - Controlled value (`string`). Passing the prop, even as `undefined`, makes the component controlled.
 * - `defaultValue` - Initial value when uncontrolled (`string`).
 * - `onValueChange` - Called with the new text, also after clearing.
 * - `onChange` - Native change event. Not called when the value is cleared.
 * - `onClear` - Called after the value is cleared with the button or Escape.
 * - `invalid` - Marks the control as invalid. A surrounding `Field` with an error does it too.
 * - Other `<input>` attributes except `type` (`placeholder` defaults to `'Search'`); `className` goes to the wrapper
 */
export type SearchInputProps = Omit<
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
   * Called with the new text, also after clearing.
   */
  onValueChange?: (value: string) => void;
  /**
   * Native change event. Not called when the value is cleared.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /**
   * Called after the value is cleared with the button or Escape.
   */
  onClear?: () => void;
  /**
   * Marks the control as invalid. A surrounding `Field` with an error does it too.
   * @default false
   */
  invalid?: boolean;
};

/**
 * `SearchInput` is a search field with a clear button.
 *
 * ## Features
 * - Clears with the button or the Escape key
 * - Takes id, description, invalid, required and disabled state from a surrounding `Field`
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <SearchInput aria-label='Search users' value={query} onValueChange={setQuery} />
 * ```
 *
 * ### Props
 * - `value` - Controlled value (`string`). Passing the prop, even as `undefined`, makes the component controlled.
 * - `defaultValue` - Initial value when uncontrolled (`string`).
 * - `onValueChange` - Called with the new text, also after clearing.
 * - `onChange` - Native change event. Not called when the value is cleared.
 * - `onClear` - Called after the value is cleared with the button or Escape.
 * - `invalid` - Marks the control as invalid. A surrounding `Field` with an error does it too.
 * - Other `<input>` attributes except `type` (`placeholder` defaults to `'Search'`); `className` goes to the wrapper
 *
 * ### Returns
 * - A `<div>` with `<input type="search">` and the clear button; `ref` points to the `<input>`
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>((rawProps, ref) => {
  const {
    className,
    value,
    defaultValue = '',
    onValueChange,
    onChange,
    onClear,
    placeholder = 'Search',
    invalid: invalidProp = false,
    disabled: disabledProp = false,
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
    const [internalValue, setInternalValue] = useState(defaultValue);
    const currentValue = isControlled ? value ?? '' : internalValue;

    const commit = (nextValue: string) => {
      if (!isControlled) {
        setInternalValue(nextValue);
      }
      onValueChange?.(nextValue);
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      commit(event.target.value);
      onChange?.(event);
    };

    const handleClear = () => {
      commit('');
      onClear?.();
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Escape' && currentValue) {
        handleClear();
      }
      props.onKeyDown?.(event);
    };

    return (
      <div className={cn(styles.root, className)} data-invalid={invalid ? '' : undefined}>
        <input
          ref={ref}
          type='search'
          value={currentValue}
          placeholder={placeholder}
          disabled={disabled}
          className={styles.input}
          {...props}
          {...field.attributes}
          aria-invalid={invalid || props['aria-invalid']}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <button
          type='button'
          aria-label='Clear search'
          className={styles.clearButton}
          onClick={handleClear}
          disabled={disabled || !currentValue}
        >
          x
        </button>
      </div>
    );
  });

SearchInput.displayName = 'SearchInput';
