import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/cn/cn';
import styles from './empty-state.module.scss';

/**
 * Props of {@link EmptyState}.
 *
 * ### Props
 * - `title` - Heading of the empty state (`ReactNode`, required).
 * - `description` - Explanation below the title (`ReactNode`).
 * - `icon` - Icon or illustration above the text (`ReactNode`).
 * - `actions` - Buttons or links (`ReactNode`).
 * - `compact` - Uses less space.
 * - Other `<section>` attributes, including `role`
 */
export type EmptyStateProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Heading of the empty state (`ReactNode`, required).
   */
  title: ReactNode;
  /**
   * Explanation below the title (`ReactNode`).
   */
  description?: ReactNode;
  /**
   * Icon or illustration above the text (`ReactNode`).
   */
  icon?: ReactNode;
  /**
   * Buttons or links (`ReactNode`).
   */
  actions?: ReactNode;
  /**
   * Uses less space.
   * @default false
   */
  compact?: boolean;
};

/**
 * `EmptyState` explains that there is nothing to show and offers a next step.
 *
 * ## Features
 * - Title, description, icon and actions
 * - Compact layout for small containers
 * - Has `role="status"`
 *
 * ## Examples
 * ```tsx
 * <EmptyState
 *   title='No users found'
 *   description='Change the filters or invite someone.'
 *   actions={<Button onClick={save}>Invite</Button>}
 * />
 * ```
 *
 * ### Props
 * - `title` - Heading of the empty state (`ReactNode`, required).
 * - `description` - Explanation below the title (`ReactNode`).
 * - `icon` - Icon or illustration above the text (`ReactNode`).
 * - `actions` - Buttons or links (`ReactNode`).
 * - `compact` - Uses less space.
 * - Other `<section>` attributes, including `role`
 *
 * ### Returns
 * - A `<section>` with an `<h3>` title; `ref` points to the `<section>`
 */
export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, title, description, icon, actions, compact = false, ...props }, ref) => (
    <section
      ref={ref}
      className={cn(styles.root, compact && styles.compact, className)}
      role='status'
      {...props}
    >
      {icon ? <div className={styles.icon}>{icon}</div> : null}
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </section>
  )
);

EmptyState.displayName = 'EmptyState';
