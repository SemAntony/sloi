import {forwardRef, type ButtonHTMLAttributes, type MouseEventHandler, type ReactNode, type Ref} from 'react';
import {cn} from '../../lib/cn/cn';
import {Slot} from '../../lib/radix';
import styles from './button.module.scss';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantClassMap: Record<ButtonVariant, string> = {
    primary: styles.variantPrimary,
    secondary: styles.variantSecondary,
    ghost: styles.variantGhost,
    danger: styles.variantDanger
};

const sizeClassMap: Record<ButtonSize, string> = {
    sm: styles.sizeSm,
    md: styles.sizeMd,
    lg: styles.sizeLg
};

/**
 * Props of {@link Button}.
 *
 * ### Props
 * - `variant` - `'primary' | 'secondary' | 'ghost' | 'danger'`, defaults to `'primary'`
 * - `size` - `'sm' | 'md' | 'lg'`, defaults to `'md'`
 * - `fullWidth` - Stretches to the container width (`boolean`)
 * - `asChild` - Styles the child element instead (`boolean`)
 * - `iconOnly` - Square icon layout (`boolean`)
 * - `startIcon` - Decorative icon before the content (`ReactNode`)
 * - `endIcon` - Decorative icon after the content (`ReactNode`)
 * - `loading` - Busy state that blocks clicks (`boolean`)
 * - Native `<button>` attributes
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /**
     * Visual style: `'primary'`, `'secondary'`, `'ghost'` or `'danger'`.
     * @default 'primary'
     */
    variant?: ButtonVariant;
    /**
     * Control size: `'sm'`, `'md'` or `'lg'`.
     * @default 'md'
     */
    size?: ButtonSize;
    /**
     * Stretches the button to the width of its container.
     * @default false
     */
    fullWidth?: boolean;
    /**
     * Applies the button styles and behavior to the single child element, such as a link, instead of rendering a `<button>`.
     * @default false
     */
    asChild?: boolean;
    /**
     * Square layout for a button that shows only an icon. Give it an `aria-label`.
     * @default false
     */
    iconOnly?: boolean;
    /**
     * Decorative icon before the content (`aria-hidden`). Pass a meaningful icon as `children` instead.
     */
    startIcon?: ReactNode;
    /**
     * Decorative icon after the content (`aria-hidden`).
     */
    endIcon?: ReactNode;
    /**
     * Shows a spinner, sets `aria-busy` and `aria-disabled` and ignores clicks. The button stays focusable.
     * With `iconOnly` the content is hidden, so the name must come from `aria-label`.
     * @default false
     */
    loading?: boolean;
}

/**
 * `Button` triggers an action. Use `asChild` with a link for navigation.
 *
 * ## Features
 * - Four variants and three sizes
 * - Loading state that blocks clicks and keeps focus
 * - Decorative start and end icons, icon-only and full-width layouts
 * - Polymorphic rendering through `asChild`
 *
 * ## Examples
 * ```tsx
 * <Button variant='secondary' loading={isSaving} onClick={save}>
 *   Save
 * </Button>
 * <Button asChild>
 *   <a href='/docs'>Documentation</a>
 * </Button>
 * ```
 *
 * ### Props
 * - `variant` - Visual style (`'primary' | 'secondary' | 'ghost' | 'danger'`, defaults to `'primary'`)
 * - `size` - Control size (`'sm' | 'md' | 'lg'`, defaults to `'md'`)
 * - `loading` - Busy state (`boolean`, defaults to `false`)
 * - `startIcon`, `endIcon` - Decorative icons (`ReactNode`)
 * - `iconOnly`, `fullWidth` - Layout flags (`boolean`, default to `false`)
 * - `asChild` - Style the child element instead (`boolean`, defaults to `false`)
 * - `type` - Native button type (defaults to `'button'`, so it does not submit a form)
 * - `onClick` - Click handler, not called while loading
 *
 * ### Returns
 * - A `<button>`, or the child element with `asChild`; `ref` points to it
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({
         variant = 'primary',
         size = 'md',
         fullWidth = false,
         asChild = false,
         iconOnly = false,
         loading = false,
         startIcon,
         endIcon,
         className,
         type = 'button',
         onClick,
         children,
         ...props
     }, ref) => {
        const classes = cn(
            styles.root,
            variantClassMap[variant],
            sizeClassMap[size],
            fullWidth && styles.fullWidth,
            iconOnly && styles.iconOnly,
            loading && styles.loading,
            className
        );

        const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
            if (loading) {
                event.preventDefault();
                return;
            }
            onClick?.(event);
        };

        // При loading спиннер занимает место стартовой иконки.
        const start = startIcon && !loading
            ? <span className={styles.icon} aria-hidden='true'>{startIcon}</span>
            : null;
        const end = endIcon
            ? <span className={styles.icon} aria-hidden='true'>{endIcon}</span>
            : null;

        const loadingProps = loading ? {'aria-busy': true, 'aria-disabled': true} : undefined;

        if (asChild) {
            return (
                <Slot.Root ref={ref as unknown as Ref<HTMLElement>}
                           className={classes} {...props} {...loadingProps}
                           onClick={handleClick}>
                    {start}
                    <Slot.Slottable>{children}</Slot.Slottable>
                    {end}
                </Slot.Root>
            );
        }

        return (
            <button ref={ref} className={classes} type={type} {...props} {...loadingProps}
                    onClick={handleClick}>
                {start}
                {children}
                {end}
            </button>
        );
    }
);

Button.displayName = 'Button';
