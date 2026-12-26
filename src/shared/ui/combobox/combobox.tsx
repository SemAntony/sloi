import {
  forwardRef,
  useId,
  useRef,
  type InputHTMLAttributes,
} from 'react';
import { useComboboxController } from '@sloi/headless-core';
import { Button } from '../button';
import { Icon, IconX } from '../icon';
import { Input } from '../input';
import { Popover, PopoverAnchor, PopoverContent, PopoverPortal } from '../primitives/popover';
import { cn } from '../../lib/cn/cn';
import styles from './combobox.module.scss';

/** One option of a {@link Combobox}. Declared locally so the published types do not depend on `@sloi/headless-core`. */
export type ComboboxOption = {
  /**
   * Unique value reported by `onValueChange`.
   */
  value: string;
  /**
   * Text shown in the list and in the input.
   */
  label: string;
  /**
   * Makes the option not selectable.
   * @default false
   */
  disabled?: boolean;
  /**
   * Extra words the search also matches.
   */
  keywords?: string[];
};

/**
 * Props of {@link Combobox}.
 *
 * ### Props
 * - `options` - Options of the list (`ComboboxOption[]`).
 * - `value` - Selected value when controlled (`string`).
 * - `defaultValue` - Initially selected value when uncontrolled (`string`).
 * - `onValueChange` - Called with the selected value, or `undefined` after clearing.
 * - `searchValue` - Text of the input when controlled (`string`).
 * - `defaultSearchValue` - Initial text of the input when uncontrolled (`string`).
 * - `onSearchValueChange` - Called when the text of the input changes.
 * - `placeholder` - Placeholder of the input.
 * - `emptyMessage` - Text shown when nothing matches.
 * - `invalid` - Marks the input as invalid.
 * - `clearable` - Shows a button that clears the value and the text.
 * - `contentClassName` - Class of the popup.
 * - `inputClassName` - Class of the input.
 * - Other `<input>` attributes. `name` adds a hidden input with the selected value; `className` goes to the wrapper
 */
export interface ComboboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange'> {
  /**
   * Options of the list (`ComboboxOption[]`).
   */
  options: ComboboxOption[];
  /**
   * Selected value when controlled (`string`).
   */
  value?: string;
  /**
   * Initially selected value when uncontrolled (`string`).
   */
  defaultValue?: string;
  /**
   * Called with the selected value, or `undefined` after clearing.
   */
  onValueChange?: (value: string | undefined) => void;
  /**
   * Text of the input when controlled (`string`).
   */
  searchValue?: string;
  /**
   * Initial text of the input when uncontrolled (`string`).
   */
  defaultSearchValue?: string;
  /**
   * Called when the text of the input changes.
   */
  onSearchValueChange?: (value: string) => void;
  /**
   * Placeholder of the input.
   * @default 'Search...'
   */
  placeholder?: string;
  /**
   * Text shown when nothing matches.
   * @default 'No options found.'
   */
  emptyMessage?: string;
  /**
   * Marks the input as invalid.
   * @default false
   */
  invalid?: boolean;
  /**
   * Shows a button that clears the value and the text.
   * @default true
   */
  clearable?: boolean;
  /**
   * Class of the popup.
   */
  contentClassName?: string;
  /**
   * Class of the input.
   */
  inputClassName?: string;
}

/**
 * `Combobox` is a text input with a filtered list of options to pick one from.
 *
 * ## Features
 * - Filters by label, value and keywords, ignoring case
 * - Arrow keys, Enter and Escape
 * - Optional clear button
 * - Controlled or uncontrolled value and search text
 *
 * ## Examples
 * ```tsx
 * <Combobox
 *   aria-label='Country'
 *   options={[
 *     { value: 'am', label: 'Armenia' },
 *     { value: 'ge', label: 'Georgia' }
 *   ]}
 *   value={country}
 *   onValueChange={setCountry}
 * />
 * ```
 *
 * ### Props
 * - `options` - Options of the list (`ComboboxOption[]`).
 * - `value` - Selected value when controlled (`string`).
 * - `defaultValue` - Initially selected value when uncontrolled (`string`).
 * - `onValueChange` - Called with the selected value, or `undefined` after clearing.
 * - `searchValue` - Text of the input when controlled (`string`).
 * - `defaultSearchValue` - Initial text of the input when uncontrolled (`string`).
 * - `onSearchValueChange` - Called when the text of the input changes.
 * - `placeholder` - Placeholder of the input.
 * - `emptyMessage` - Text shown when nothing matches.
 * - `invalid` - Marks the input as invalid.
 * - `clearable` - Shows a button that clears the value and the text.
 * - `contentClassName` - Class of the popup.
 * - `inputClassName` - Class of the input.
 * - Other `<input>` attributes. `name` adds a hidden input with the selected value; `className` goes to the wrapper
 *
 * ### Returns
 * - A `<div>` with an `<input role="combobox">` and a popup listbox; `ref` points to the `<input>`
 *
 * The text of the input is also the filter: after a selection the list shows only options that match the selected label until the text is changed.
 */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>((rawProps, ref) => {
  const {
    className,
    options,
    value,
    defaultValue,
    onValueChange,
    searchValue,
    defaultSearchValue,
    onSearchValueChange,
    placeholder = 'Search...',
    emptyMessage = 'No options found.',
    disabled = false,
    required,
    name,
    invalid = false,
    clearable = true,
    contentClassName,
    inputClassName,
    onBlur,
    onFocus,
    onKeyDown,
    ...props
  } = rawProps;

  const controller = useComboboxController({
    options,
    value,
    defaultValue,
    onValueChange,
    searchValue,
    defaultSearchValue,
    onSearchValueChange,
    disabled
  });

  const listboxId = useId();
  const controlRef = useRef<HTMLDivElement>(null);

  return (
    <div className={cn(styles.root, className)}>
      <Popover open={controller.open} onOpenChange={controller.setOpen}>
        <PopoverAnchor asChild>
          <div ref={controlRef} className={styles.control}>
            <Input
              {...props}
              ref={ref}
              role='combobox'
              aria-haspopup='listbox'
              aria-controls={listboxId}
              aria-expanded={controller.open}
              aria-autocomplete='list'
              aria-activedescendant={controller.getActiveDescendantId(listboxId)}
              className={cn(styles.input, inputClassName)}
              value={controller.searchValue}
              onChange={(event) => {
                controller.commitSearchValue(event.target.value);
                controller.setOpen(true);
              }}
              onFocus={(event) => {
                if (!disabled) {
                  controller.setOpen(true);
                }
                onFocus?.(event);
              }}
              onBlur={onBlur}
              onKeyDown={(event) => controller.handleInputKeyDown(event, onKeyDown)}
              disabled={disabled}
              required={required}
              placeholder={placeholder}
              invalid={invalid}
            />

            {clearable && !disabled && (controller.searchValue || controller.selectedValue) ? (
              <Button
                type='button'
                variant='ghost'
                size='sm'
                className={styles.clearButton}
                onClick={controller.clearValue}
                aria-label='Clear value'
              >
                <Icon size='sm' icon={IconX} />
              </Button>
            ) : null}
          </div>
        </PopoverAnchor>

        <PopoverPortal>
          {/* Попап комбобокса это сам listbox, а не диалог: role=dialog от Radix заменён на presentation. */}
          <PopoverContent
            role='presentation'
            className={cn(styles.content, contentClassName)}
            align='start'
            onOpenAutoFocus={(event) => event.preventDefault()}
            // Input это якорь, а не Trigger, поэтому Radix считает фокус и клик по нему событием «снаружи»
            // и закрывает список сразу после открытия по onFocus. Для самого поля закрытие отменяем.
            onInteractOutside={(event) => {
              if (controlRef.current?.contains(event.target as Node)) {
                event.preventDefault();
              }
            }}
          >
            {/* Опции лежат прямо в listbox: промежуточные li ломали связь listbox > option. */}
            <div id={listboxId} role='listbox' className={styles.list}>
              {controller.filteredOptions.map((option, index) => (
                <button
                  key={option.value}
                  id={`${listboxId}-option-${option.value}`}
                  type='button'
                  role='option'
                  aria-selected={controller.selectedValue === option.value}
                  disabled={option.disabled}
                  data-active={index === controller.activeIndex ? 'true' : 'false'}
                  data-selected={controller.selectedValue === option.value ? 'true' : 'false'}
                  className={styles.option}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => controller.selectOption(option)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {controller.filteredOptions.length === 0 ? <p className={styles.empty}>{emptyMessage}</p> : null}
          </PopoverContent>
        </PopoverPortal>
      </Popover>

      {name ? (
        <input type='hidden' name={name} value={controller.selectedValue ?? ''} required={required} disabled={disabled} />
      ) : null}
    </div>
  );
});

Combobox.displayName = 'Combobox';
