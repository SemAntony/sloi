import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type HTMLAttributes,
  type ReactNode
} from 'react';
import { cn } from '../../lib/cn/cn';
import styles from './input-group.module.scss';

type ChildWithClassName = {
  className?: string;
  disabled?: boolean;
  'aria-invalid'?: boolean | 'true' | 'false';
};

/**
 * Props of {@link InputGroup}.
 *
 * ### Props
 * - `startElement` - Content before the control, such as an icon or a currency sign (`ReactNode`).
 * - `endElement` - Content after the control (`ReactNode`).
 * - `invalid` - Invalid state of the group and its control.
 * - `disabled` - Disables the control, unless the control sets `disabled` itself.
 * - `children` - Exactly one control element; other `<div>` attributes go to the wrapper
 */
export type InputGroupProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content before the control, such as an icon or a currency sign (`ReactNode`).
   */
  startElement?: ReactNode;
  /**
   * Content after the control (`ReactNode`).
   */
  endElement?: ReactNode;
  /**
   * Invalid state of the group and its control.
   * @default false
   */
  invalid?: boolean;
  /**
   * Disables the control, unless the control sets `disabled` itself.
   * @default false
   */
  disabled?: boolean;
};

/**
 * `InputGroup` puts icons, text or buttons next to one input inside a shared frame.
 *
 * ## Features
 * - Start and end slots
 * - Passes `disabled` and `aria-invalid` to the control, replacing its own `aria-invalid`
 *
 * ## Examples
 * ```tsx
 * <InputGroup startElement='$' endElement='USD'>
 *   <Input aria-label='Price' inputMode='decimal' />
 * </InputGroup>
 * ```
 *
 * ### Props
 * - `startElement` - Content before the control, such as an icon or a currency sign (`ReactNode`).
 * - `endElement` - Content after the control (`ReactNode`).
 * - `invalid` - Invalid state of the group and its control.
 * - `disabled` - Disables the control, unless the control sets `disabled` itself.
 * - `children` - Exactly one control element; other `<div>` attributes go to the wrapper
 *
 * ### Returns
 * - A `<div>` with the slots and the control; `ref` points to the `<div>`
 */
export const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(
  ({ className, startElement, endElement, children, invalid = false, disabled = false, ...props }, ref) => {
    const control = isValidElement(children)
      ? cloneElement(children as React.ReactElement<ChildWithClassName>, {
          className: cn(styles.control, (children.props as ChildWithClassName).className),
          disabled: (children.props as ChildWithClassName).disabled ?? disabled,
          'aria-invalid': invalid ? true : undefined
        })
      : Children.only(children);

    return (
      <div
        ref={ref}
        className={cn(styles.root, className)}
        data-disabled={disabled ? '' : undefined}
        data-invalid={invalid ? '' : undefined}
        {...props}
      >
        {startElement ? <span className={styles.adornment}>{startElement}</span> : null}
        {control}
        {endElement ? <span className={styles.adornment}>{endElement}</span> : null}
      </div>
    );
  }
);

InputGroup.displayName = 'InputGroup';
