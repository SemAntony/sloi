import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/cn/cn';
import styles from './card.module.scss';

/** Surface style of a {@link Card}. */
export type CardVariant = 'elevated' | 'outlined';
/** Inner spacing of a {@link Card}. */
export type CardPadding = 'sm' | 'md' | 'lg';

const variantClassMap: Record<CardVariant, string> = {
  elevated: styles.variantElevated,
  outlined: styles.variantOutlined
};

const paddingClassMap: Record<CardPadding, string> = {
  sm: styles.paddingSm,
  md: styles.paddingMd,
  lg: styles.paddingLg
};

/**
 * Props of {@link Card}.
 *
 * ### Props
 * - `variant` - Surface style: `'elevated'` or `'outlined'`.
 * - `padding` - Inner spacing: `'sm'`, `'md'` or `'lg'`.
 * - Native attributes of the `<section>`
 */
export type CardProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Surface style: `'elevated'` or `'outlined'`.
   * @default 'elevated'
   */
  variant?: CardVariant;
  /**
   * Inner spacing: `'sm'`, `'md'` or `'lg'`.
   * @default 'md'
   */
  padding?: CardPadding;
};

/**
 * `Card` is a bordered or raised container that groups related content.
 *
 * ## Features
 * - Two variants and three paddings
 * - Parts for header, title, description, content and footer
 *
 * ## Examples
 * ```tsx
 * <Card variant='outlined'>
 *   <CardHeader>
 *     <CardTitle>Profile</CardTitle>
 *     <CardDescription>Visible to your team</CardDescription>
 *   </CardHeader>
 *   <CardContent>Sem</CardContent>
 *   <CardFooter>
 *     <Button onClick={save}>Save</Button>
 *   </CardFooter>
 * </Card>
 * ```
 *
 * ### Props
 * - `variant` - Surface style: `'elevated'` or `'outlined'`.
 * - `padding` - Inner spacing: `'sm'`, `'md'` or `'lg'`.
 * - Native attributes of the `<section>`
 *
 * ### Returns
 * - A `<section>`; `ref` points to it
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'elevated', padding = 'md', ...props }, ref) => (
    <section
      ref={ref}
      className={cn(styles.root, variantClassMap[variant], paddingClassMap[padding], className)}
      data-variant={variant}
      {...props}
    />
  )
);

/**
 * `CardHeader` is the top area of a `Card`, usually with the title and description.
 *
 * ## Features
 * - Styled to match the card
 * - Use it inside `Card`
 *
 * ## Examples
 * ```tsx
 * <Card variant='outlined'>
 *   <CardHeader>
 *     <CardTitle>Profile</CardTitle>
 *   </CardHeader>
 * </Card>
 * ```
 *
 * ### Props
 * - Native `<header>` attributes
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<header>`; `ref` points to it
 */
export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <header ref={ref} className={cn(styles.header, className)} {...props} />
);

/**
 * `CardTitle` is the heading of a `Card`.
 *
 * ## Features
 * - Styled to match the card
 * - Use it inside `Card`
 *
 * ## Examples
 * ```tsx
 * <Card variant='outlined'>
 *   <CardHeader>
 *     <CardTitle>Profile</CardTitle>
 *   </CardHeader>
 * </Card>
 * ```
 *
 * ### Props
 * - Native `<h3>` attributes
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<h3>`; `ref` points to it
 */
export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => <h3 ref={ref} className={cn(styles.title, className)} {...props} />
);

/**
 * `CardDescription` is the supporting text under a `CardTitle`.
 *
 * ## Features
 * - Styled to match the card
 * - Use it inside `Card`
 *
 * ## Examples
 * ```tsx
 * <Card variant='outlined'>
 *   <CardHeader>
 *     <CardDescription>Visible to your team</CardDescription>
 *   </CardHeader>
 * </Card>
 * ```
 *
 * ### Props
 * - Native `<p>` attributes
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<p>`; `ref` points to it
 */
export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => <p ref={ref} className={cn(styles.description, className)} {...props} />
);

/**
 * `CardContent` is the main body of a `Card`.
 *
 * ## Features
 * - Styled to match the card
 * - Use it inside `Card`
 *
 * ## Examples
 * ```tsx
 * <Card variant='outlined'>
 *   <CardContent>Sem</CardContent>
 * </Card>
 * ```
 *
 * ### Props
 * - Native `<div>` attributes
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn(styles.content, className)} {...props} />
);

/**
 * `CardFooter` is the bottom area of a `Card`, usually with actions.
 *
 * ## Features
 * - Styled to match the card
 * - Use it inside `Card`
 *
 * ## Examples
 * ```tsx
 * <Card variant='outlined'>
 *   <CardFooter>
 *     <Button onClick={save}>Save</Button>
 *   </CardFooter>
 * </Card>
 * ```
 *
 * ### Props
 * - Native `<footer>` attributes
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<footer>`; `ref` points to it
 */
export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <footer ref={ref} className={cn(styles.footer, className)} {...props} />
);

Card.displayName = 'Card';
CardHeader.displayName = 'CardHeader';
CardTitle.displayName = 'CardTitle';
CardDescription.displayName = 'CardDescription';
CardContent.displayName = 'CardContent';
CardFooter.displayName = 'CardFooter';
