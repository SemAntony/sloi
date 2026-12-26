import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/cn/cn';
import styles from './alert.module.scss';

/** Semantic tone of an {@link Alert}. */
export type AlertTone = 'info' | 'success' | 'warning' | 'error';

const toneClassMap: Record<AlertTone, string> = {
  info: styles.toneInfo,
  success: styles.toneSuccess,
  warning: styles.toneWarning,
  error: styles.toneError
};

/**
 * Props of {@link Alert}.
 *
 * ### Props
 * - `tone` - `'info' | 'success' | 'warning' | 'error'`, defaults to `'info'`
 * - `title` - Heading (`ReactNode`)
 * - `description` - Text below the title (`ReactNode`)
 * - `icon` - Icon before the body (`ReactNode`)
 * - `actions` - Buttons or links (`ReactNode`)
 * - Other `<div>` attributes, including `role`, `className` and `children`
 */
export type AlertProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Visual and semantic variant.
   * @default 'info'
   */
  tone?: AlertTone;
  /**
   * Heading at the top of the body.
   */
  title?: ReactNode;
  /**
   * Supporting text below the title.
   */
  description?: ReactNode;
  /**
   * Icon before the body.
   */
  icon?: ReactNode;
  /**
   * Buttons or links at the trailing side.
   */
  actions?: ReactNode;
};

/**
 * `Alert` is a flexible, accessible notification component used to communicate contextual feedback messages to users.
 * It supports multiple visual tones, optional icons, titles, descriptions, custom children, and action controls.
 * The component automatically assigns an appropriate ARIA `role` based on the selected tone unless explicitly overridden.
 *
 * ## Features:
 * - Four semantic tones: `info`, `success`, `warning`, and `error`
 * - Automatic ARIA `role` handling (`alert` for `error`/`warning`, `status` for `info`/`success`)
 * - Optional leading icon slot
 * - Structured `title`, `description`, and free-form `children` content
 * - Optional `actions` slot for buttons or links
 * - Forwards `ref` to the underlying `div` element
 * - Exposes `data-tone` attribute for styling or testing hooks
 * - Inherits all standard HTML `div` attributes
 *
 * ## Examples:
 * ```tsx
 * <Alert
 *   tone='warning'
 *   title='Unsaved changes'
 *   description='Please save your work before leaving this page.'
 *   icon={<span>!</span>}
 *   actions={<button type='button'>Save</button>}
 * />
 * ```
 *
 * ### Props
 * - `tone` - Visual and semantic style variant of the alert (`'info' | 'success' | 'warning' | 'error'`, defaults to `'info'`)
 * - `title` - Optional heading displayed at the top of the alert body (`ReactNode`)
 * - `description` - Optional supporting text displayed below the title (`ReactNode`)
 * - `icon` - Optional icon element rendered before the alert body (`ReactNode`)
 * - `actions` - Optional action elements (e.g., buttons, links) rendered on the trailing side (`ReactNode`)
 * - `role` - ARIA role override (defaults to `'alert'` for `'error'` and `'warning'`, `'status'` for `'info'` and `'success'`)
 * - `className` - Additional class name(s) merged with the root element styles (`string`)
 * - `children` - Optional custom content rendered inside the alert body after the description (`ReactNode`)
 * - `...props` - All remaining standard HTML `div` attributes (`HTMLAttributes<HTMLDivElement>`)
 *
 * ### Returns
 * - A forwarded-ref `div` element styled according to the selected `tone` with accessible role semantics and optional icon, body, and action slots
 */

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ className, tone = 'info', title, description, icon, actions, role, children, ...props }, ref) => (
    <div
      ref={ref}
      role={role ?? (tone === 'error' || tone === 'warning' ? 'alert' : 'status')}
      className={cn(styles.root, toneClassMap[tone], className)}
      data-tone={tone}
      {...props}
    >
      {icon ? <div className={styles.icon}>{icon}</div> : null}
      <div className={styles.body}>
        {title ? <h4 className={styles.title}>{title}</h4> : null}
        {description ? <p className={styles.description}>{description}</p> : null}
        {children}
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </div>
  )
);

Alert.displayName = 'Alert';
