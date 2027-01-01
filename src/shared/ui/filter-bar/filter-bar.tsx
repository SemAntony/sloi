import { forwardRef, useState, type FormHTMLAttributes, type ReactNode, type SubmitEvent } from 'react';
import { Button } from '../button';
import { SearchInput } from '../search-input';
import { cn } from '../../lib/cn/cn';
import styles from './filter-bar.module.scss';

/**
 * Props of {@link FilterBar}.
 *
 * ### Props
 * - `query` - Search text when controlled (`string`).
 * - `defaultQuery` - Initial search text when uncontrolled.
 * - `onQueryChange` - Called on every change of the search text.
 * - `onSearch` - Called with the text on submit, and with `''` on reset.
 * - `onReset` - Called by the reset button. Reset your own `filters` here.
 * - `filters` - Extra filter controls (`ReactNode`).
 * - `actions` - Extra buttons next to reset (`ReactNode`).
 * - `placeholder` - Placeholder of the search field.
 * - `searchButtonLabel` - Text of the submit button.
 * - `resetButtonLabel` - Text of the reset button.
 * - `showSearchButton` - Shows the submit button.
 * - `showResetButton` - Shows the reset button.
 * - `disabled` - Disables the search field and the built-in buttons, not `filters` or `actions`.
 * - Other `<form>` attributes. `onSubmit` can call `preventDefault` to skip `onSearch`
 */
export interface FilterBarProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onChange'> {
  /**
   * Search text when controlled (`string`).
   */
  query?: string;
  /**
   * Initial search text when uncontrolled.
   * @default ''
   */
  defaultQuery?: string;
  /**
   * Called on every change of the search text.
   */
  onQueryChange?: (value: string) => void;
  /**
   * Called with the text on submit, and with `''` on reset.
   */
  onSearch?: (value: string) => void;
  /**
   * Called by the reset button. Reset your own `filters` here.
   */
  onReset?: () => void;
  /**
   * Extra filter controls (`ReactNode`).
   */
  filters?: ReactNode;
  /**
   * Extra buttons next to reset (`ReactNode`).
   */
  actions?: ReactNode;
  /**
   * Placeholder of the search field.
   * @default 'Search'
   */
  placeholder?: string;
  /**
   * Text of the submit button.
   * @default 'Search'
   */
  searchButtonLabel?: string;
  /**
   * Text of the reset button.
   * @default 'Reset'
   */
  resetButtonLabel?: string;
  /**
   * Shows the submit button.
   * @default true
   */
  showSearchButton?: boolean;
  /**
   * Shows the reset button.
   * @default true
   */
  showResetButton?: boolean;
  /**
   * Disables the search field and the built-in buttons, not `filters` or `actions`.
   * @default false
   */
  disabled?: boolean;
}

/**
 * `FilterBar` is a form with a search field, filter controls and search and reset buttons.
 *
 * ## Features
 * - Submits with Enter or the search button without reloading the page
 * - Reset clears the search text
 * - Slots for filters and actions
 *
 * ## Examples
 * ```tsx
 * <FilterBar query={query} onQueryChange={setQuery} onSearch={runSearch} onReset={save} />
 * ```
 *
 * ### Props
 * - `query` - Search text when controlled (`string`).
 * - `defaultQuery` - Initial search text when uncontrolled.
 * - `onQueryChange` - Called on every change of the search text.
 * - `onSearch` - Called with the text on submit, and with `''` on reset.
 * - `onReset` - Called by the reset button. Reset your own `filters` here.
 * - `filters` - Extra filter controls (`ReactNode`).
 * - `actions` - Extra buttons next to reset (`ReactNode`).
 * - `placeholder` - Placeholder of the search field.
 * - `searchButtonLabel` - Text of the submit button.
 * - `resetButtonLabel` - Text of the reset button.
 * - `showSearchButton` - Shows the submit button.
 * - `showResetButton` - Shows the reset button.
 * - `disabled` - Disables the search field and the built-in buttons, not `filters` or `actions`.
 * - Other `<form>` attributes. `onSubmit` can call `preventDefault` to skip `onSearch`
 *
 * ### Returns
 * - A `<form>`; `ref` points to it
 */
export const FilterBar = forwardRef<HTMLFormElement, FilterBarProps>((rawProps, ref) => {
  const {
    className,
    query,
    defaultQuery = '',
    onQueryChange,
    onSearch,
    onReset,
    filters,
    actions,
    placeholder = 'Search',
    searchButtonLabel = 'Search',
    resetButtonLabel = 'Reset',
    showSearchButton = true,
    showResetButton = true,
    disabled = false,
    onSubmit,
    ...props
  } = rawProps;

  const isControlled = Object.prototype.hasOwnProperty.call(rawProps, 'query');
  const [internalQuery, setInternalQuery] = useState(defaultQuery);
  const currentQuery = isControlled ? query ?? '' : internalQuery;

  const commitQuery = (nextQuery: string) => {
    if (!isControlled) {
      setInternalQuery(nextQuery);
    }
    onQueryChange?.(nextQuery);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    onSubmit?.(event);
    if (event.defaultPrevented) {
      return;
    }
    event.preventDefault();
    onSearch?.(currentQuery);
  };

  const handleReset = () => {
    commitQuery('');
    onReset?.();
    onSearch?.('');
  };

  return (
    <form ref={ref} className={cn(styles.root, className)} onSubmit={handleSubmit} {...props}>
      <div className={styles.searchBlock}>
        <SearchInput
          value={currentQuery}
          onValueChange={commitQuery}
          placeholder={placeholder}
          disabled={disabled}
          className={styles.search}
        />
        {showSearchButton ? (
          <Button type='submit' variant='secondary' size='sm' disabled={disabled}>
            {searchButtonLabel}
          </Button>
        ) : null}
      </div>

      {filters ? <div className={styles.filters}>{filters}</div> : null}

      <div className={styles.actions}>
        {showResetButton ? (
          <Button type='button' variant='ghost' size='sm' onClick={handleReset} disabled={disabled}>
            {resetButtonLabel}
          </Button>
        ) : null}
        {actions}
      </div>
    </form>
  );
});

FilterBar.displayName = 'FilterBar';
