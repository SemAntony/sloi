import { DayPicker, type Matcher } from 'react-day-picker';
import { forwardRef, useMemo, useState, type InputHTMLAttributes } from 'react';
import { Button } from '../button';
import {
  Popover,
  PopoverContent,
  PopoverPortal,
  PopoverTrigger
} from '../primitives/popover';
import { cn } from '../../lib/cn/cn';
import styles from './date-picker.module.scss';
import 'react-day-picker/style.css';

/** Selection mode of a {@link DatePicker}. */
export type DatePickerMode = 'single' | 'multiple' | 'range';
/** Value in `single` mode. */
export type DatePickerSingleValue = Date | undefined;
/** Value in `multiple` mode. */
export type DatePickerMultipleValue = Date[] | undefined;
/** A period of days. Declared locally so the published types do not depend on `react-day-picker`. */
export type DatePickerDateRange = {
  /**
   * First day of the period.
   */
  from: Date | undefined;
  /**
   * Last day of the period.
   */
  to?: Date | undefined;
};

/** Value in `range` mode. */
export type DatePickerRangeValue = DatePickerDateRange | undefined;
/** Value of a {@link DatePicker} in any mode. */
export type DatePickerValue =
  | DatePickerSingleValue
  | DatePickerMultipleValue
  | DatePickerRangeValue;

type DatePickerCommonProps = {
  /**
   * Disables the trigger.
   * @default false
   */
  disabled?: boolean;
  /**
   * Keeps a value selected once chosen and blocks form submission while there is none.
   * @default false
   */
  required?: boolean;
  /**
   * Adds hidden inputs with `YYYY-MM-DD` values for native forms.
   */
  name?: string;
  /**
   * Earliest selectable day (`Date`).
   */
  min?: Date;
  /**
   * Latest selectable day (`Date`).
   */
  max?: Date;
  /**
   * Locale of the trigger text and of the calendar. The previous and next button names stay English.
   * @default navigator.language
   */
  locale?: string;
  /**
   * Trigger text without a value.
   * @default 'Pick a date'
   */
  placeholder?: string;
  /**
   * Class of the wrapper.
   */
  className?: string;
  /**
   * Class of the trigger button.
   */
  triggerClassName?: string;
  /**
   * Class of the popup.
   */
  contentClassName?: string;
  /**
   * Class of the calendar.
   */
  calendarClassName?: string;
};

type DatePickerSingleProps = DatePickerCommonProps & {
  /**
   * Selection mode 'single'.
   * @default 'single'
   */
  mode?: 'single';
  /**
   * Selected value when controlled (`Date`). Passing the prop, even as `undefined`, makes the component controlled.
   */
  value?: DatePickerSingleValue;
  /**
   * Initial value when uncontrolled (`Date`).
   */
  defaultValue?: DatePickerSingleValue;
  /**
   * Called when the selection changes.
   */
  onValueChange?: (value: DatePickerSingleValue) => void;
};

type DatePickerMultipleProps = DatePickerCommonProps & {
  /**
   * Selection mode 'multiple'.
   */
  mode: 'multiple';
  /**
   * Selected value when controlled (`Date[]`). Passing the prop, even as `undefined`, makes the component controlled.
   */
  value?: DatePickerMultipleValue;
  /**
   * Initial value when uncontrolled (`Date[]`).
   */
  defaultValue?: DatePickerMultipleValue;
  /**
   * Called when the selection changes.
   */
  onValueChange?: (value: DatePickerMultipleValue) => void;
};

type DatePickerRangeProps = DatePickerCommonProps & {
  /**
   * Selection mode 'range'.
   */
  mode: 'range';
  /**
   * Selected value when controlled (`DatePickerDateRange`). Passing the prop, even as `undefined`, makes the component controlled.
   */
  value?: DatePickerRangeValue;
  /**
   * Initial value when uncontrolled (`DatePickerDateRange`).
   */
  defaultValue?: DatePickerRangeValue;
  /**
   * Called when the selection changes.
   */
  onValueChange?: (value: DatePickerRangeValue) => void;
};

/**
 * Props of {@link DatePicker}.
 *
 * ### Props
 * - `mode` - `'single' | 'multiple' | 'range'`, defaults to `'single'`
 * - `value`, `defaultValue` - `Date`, `Date[]` or `DatePickerDateRange`, depending on `mode`
 * - `onValueChange` - Called when the selection changes
 * - `disabled` - Disables the trigger.
 * - `required` - Keeps a value selected once chosen and blocks form submission while there is none.
 * - `name` - Adds hidden inputs with `YYYY-MM-DD` values for native forms.
 * - `min` - Earliest selectable day (`Date`).
 * - `max` - Latest selectable day (`Date`).
 * - `locale` - Locale of the trigger text and of the calendar.
 * - `placeholder` - Trigger text without a value.
 * - `className` - Class of the wrapper.
 * - `triggerClassName` - Class of the trigger button.
 * - `contentClassName` - Class of the popup.
 * - `calendarClassName` - Class of the calendar.
 * - `ref` - Wrapper element
 */
export type DatePickerProps = DatePickerSingleProps | DatePickerMultipleProps | DatePickerRangeProps;

const toDateInputValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDate = (date: Date, locale: string) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date);

const buildTriggerLabel = (mode: DatePickerMode, value: DatePickerValue, locale: string, placeholder: string) => {
  if (mode === 'single') {
    const singleValue = value as DatePickerSingleValue;
    return singleValue ? formatDate(singleValue, locale) : placeholder;
  }

  if (mode === 'multiple') {
    const multipleValue = value as DatePickerMultipleValue;
    if (!multipleValue || multipleValue.length === 0) {
      return placeholder;
    }
    if (multipleValue.length === 1) {
      return formatDate(multipleValue[0], locale);
    }
    return `${multipleValue.length} dates selected`;
  }

  const rangeValue = value as DatePickerRangeValue;
  if (!rangeValue?.from && !rangeValue?.to) {
    return placeholder;
  }
  if (rangeValue?.from && rangeValue?.to) {
    return `${formatDate(rangeValue.from, locale)} - ${formatDate(rangeValue.to, locale)}`;
  }
  if (rangeValue?.from) {
    return `From ${formatDate(rangeValue.from, locale)}`;
  }
  return placeholder;
};

// Calendar texts in the requested locale, built with `Intl` so no locale files are bundled.
const getCalendarLocalization = (locale: string) => {
  const format = (options: Intl.DateTimeFormatOptions) => {
    const formatter = new Intl.DateTimeFormat(locale, options);
    return (date: Date) => formatter.format(date);
  };
  const month = format({ month: 'long' });
  const caption = format({ month: 'long', year: 'numeric' });
  const year = format({ year: 'numeric' });
  const weekday = format({ weekday: 'short' });
  const weekdayLong = format({ weekday: 'long' });
  const day = format({ day: 'numeric' });
  const fullDate = format({ dateStyle: 'full' });
  const info = new Intl.Locale(locale) as Intl.Locale & {
    weekInfo?: { firstDay: number };
    getWeekInfo?: () => { firstDay: number };
  };
  const firstDay = (info.getWeekInfo?.() ?? info.weekInfo)?.firstDay;

  return {
    weekStartsOn: firstDay === undefined ? undefined : ((firstDay % 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6),
    formatters: {
      formatCaption: caption,
      formatMonthDropdown: month,
      formatYearDropdown: year,
      formatWeekdayName: weekday,
      formatDay: day
    },
    labels: {
      labelGrid: caption,
      labelWeekday: weekdayLong,
      labelDayButton: fullDate
    }
  };
};

const HiddenInput = (props: InputHTMLAttributes<HTMLInputElement>) => (
  <input type='hidden' style={{ display: 'none' }} {...props} />
);

/**
 * `DatePicker` is a button that opens a calendar in a popover.
 *
 * ## Features
 * - Single, multiple and range selection
 * - `min` and `max` limits, month and year dropdowns
 * - Hidden inputs for native forms through `name`
 *
 * ## Examples
 * ```tsx
 * <DatePicker value={date} onValueChange={setDate} min={new Date(2026, 0, 1)} />
 * <DatePicker mode='range' name='period' />
 * ```
 *
 * ### Props
 * - `mode` - `'single' | 'multiple' | 'range'`, defaults to `'single'`
 * - `value`, `defaultValue` - `Date`, `Date[]` or `DatePickerDateRange`, depending on `mode`
 * - `onValueChange` - Called when the selection changes
 * - `disabled` - Disables the trigger.
 * - `required` - Keeps a value selected once chosen and blocks form submission while there is none.
 * - `name` - Adds hidden inputs with `YYYY-MM-DD` values for native forms.
 * - `min` - Earliest selectable day (`Date`).
 * - `max` - Latest selectable day (`Date`).
 * - `locale` - Locale of the trigger text and of the calendar.
 * - `placeholder` - Trigger text without a value.
 * - `className` - Class of the wrapper.
 * - `triggerClassName` - Class of the trigger button.
 * - `contentClassName` - Class of the popup.
 * - `calendarClassName` - Class of the calendar.
 * - `ref` - Wrapper element
 *
 * ### Returns
 * - A `<div>` with the trigger button; `ref` points to the `<div>`
 *
 * In `range` mode the popover closes after the second day is picked, so a range is at least two days.
 */
export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>((rawProps, ref) => {
  const {
    mode = 'single',
    value,
    defaultValue,
    onValueChange,
    disabled = false,
    required = false,
    name,
    min,
    max,
    locale,
    placeholder = 'Pick a date',
    className,
    triggerClassName,
    contentClassName,
    calendarClassName
  } = rawProps;
  const [open, setOpen] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState<DatePickerValue>(defaultValue);
  const isControlled = Object.prototype.hasOwnProperty.call(rawProps, 'value');
  const selectedValue = (isControlled ? value : uncontrolledValue) as DatePickerValue;
  const localeCode = locale ?? (typeof navigator !== 'undefined' ? navigator.language : 'en-US');

  // Only an explicit `locale` localizes the calendar, so server and client markup stay the same.
  const localization = useMemo(() => (locale ? getCalendarLocalization(locale) : undefined), [locale]);

  const hasValue =
    mode === 'range'
      ? Boolean((selectedValue as DatePickerRangeValue)?.from && (selectedValue as DatePickerRangeValue)?.to)
      : mode === 'multiple'
        ? Boolean((selectedValue as DatePickerMultipleValue)?.length)
        : Boolean(selectedValue);

  const disabledMatchers = useMemo<Matcher[] | undefined>(() => {
    const nextMatchers: Matcher[] = [];
    if (min) {
      nextMatchers.push({ before: min });
    }
    if (max) {
      nextMatchers.push({ after: max });
    }
    return nextMatchers.length > 0 ? nextMatchers : undefined;
  }, [max, min]);

  const startMonth = min ? new Date(min.getFullYear(), min.getMonth(), 1) : undefined;
  const endMonth = max ? new Date(max.getFullYear(), max.getMonth(), 1) : undefined;

  const commitValue = (nextValue: DatePickerValue) => {
    if (!isControlled) {
      setUncontrolledValue(nextValue);
    }

    if (mode === 'single') {
      (onValueChange as DatePickerSingleProps['onValueChange'])?.(nextValue as DatePickerSingleValue);
      if (nextValue) {
        setOpen(false);
      }
      return;
    }
    if (mode === 'multiple') {
      (onValueChange as DatePickerMultipleProps['onValueChange'])?.(
        nextValue as DatePickerMultipleValue
      );
      return;
    }

    const rangeValue = nextValue as DatePickerRangeValue;
    (onValueChange as DatePickerRangeProps['onValueChange'])?.(rangeValue);
    if (rangeValue?.from && rangeValue?.to) {
      setOpen(false);
    }
  };

  const multipleValue = selectedValue as DatePickerMultipleValue;
  const rangeValue = selectedValue as DatePickerRangeValue;
  const rangeFromValue = rangeValue?.from ? toDateInputValue(rangeValue.from) : '';
  const rangeToValue = rangeValue?.to ? toDateInputValue(rangeValue.to) : '';

  return (
    <div ref={ref} className={cn(styles.root, className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type='button'
            variant='secondary'
            size='sm'
            disabled={disabled}
            className={cn(styles.trigger, triggerClassName)}
          >
            {buildTriggerLabel(mode, selectedValue, localeCode, placeholder)}
          </Button>
        </PopoverTrigger>
        <PopoverPortal>
          <PopoverContent className={cn(styles.content, contentClassName)} align='start'>
            <DayPicker
              lang={localeCode}
              {...localization}
              // Without `min` nights the first click selects a one-day range and closes the popover.
              {...((mode === 'range' ? { min: 1 } : {}) as object)}
              mode={mode}
              selected={selectedValue as never}
              onSelect={commitValue as never}
              disabled={disabledMatchers}
              required={required}
              startMonth={startMonth}
              endMonth={endMonth}
              className={cn(styles.calendar, calendarClassName)}
              captionLayout='dropdown'
            />
          </PopoverContent>
        </PopoverPortal>
      </Popover>

      {required ? (
        // Hidden inputs are skipped by form validation, so this invisible one carries `required`.
        <input
          className={styles.validation}
          tabIndex={-1}
          aria-hidden='true'
          required
          disabled={disabled}
          value={hasValue ? 'selected' : ''}
          onChange={() => {}}
          onFocus={(event) => (event.target.parentElement?.querySelector('button') as HTMLButtonElement | null)?.focus()}
        />
      ) : null}

      {name && mode === 'single' ? (
        <HiddenInput
          name={name}
          value={(selectedValue as DatePickerSingleValue) ? toDateInputValue(selectedValue as Date) : ''}
          required={required}
          disabled={disabled}
        />
      ) : null}

      {name && mode === 'multiple'
        ? (multipleValue?.length
            ? multipleValue.map((date, index) => (
                <HiddenInput
                  key={`${toDateInputValue(date)}-${index}`}
                  name={`${name}[]`}
                  value={toDateInputValue(date)}
                  required={required && index === 0}
                  disabled={disabled}
                />
              ))
            : (
                <HiddenInput
                  name={`${name}[]`}
                  value=''
                  required={required}
                  disabled={disabled}
                />
              ))
        : null}

      {name && mode === 'range' ? (
        <>
          <HiddenInput
            name={`${name}[from]`}
            value={rangeFromValue}
            required={required}
            disabled={disabled}
          />
          <HiddenInput
            name={`${name}[to]`}
            value={rangeToValue}
            required={required}
            disabled={disabled}
          />
        </>
      ) : null}
    </div>
  );
});

DatePicker.displayName = 'DatePicker';
