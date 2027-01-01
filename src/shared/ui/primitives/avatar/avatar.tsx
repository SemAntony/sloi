import { Avatar as AvatarPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './avatar.module.scss';

/**
 * `Avatar` shows a picture of a user with a fallback.
 *
 * ## Features
 * - Fallback while the image loads or fails
 *
 * ## Examples
 * ```tsx
 * <Avatar>
 *   <AvatarImage src='/sem.png' alt='Sem' />
 *   <AvatarFallback delayMs={300}>SA</AvatarFallback>
 * </Avatar>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const Avatar = forwardRef<
  ComponentRef<typeof AvatarPrimitive.Root>,
  ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Root ref={ref} className={cn(styles.avatarRoot, className)} {...props} />
));

Avatar.displayName = 'Avatar';

/**
 * `AvatarImage` is the picture. It is rendered only after it loads.
 *
 * ## Features
 * - Reports the loading status
 *
 * ## Examples
 * ```tsx
 * <Avatar>
 *   <AvatarImage src='/sem.png' alt='Sem' />
 *   <AvatarFallback delayMs={300}>SA</AvatarFallback>
 * </Avatar>
 * ```
 *
 * ### Props
 * - `src`, `alt` - Image and its text
 * - `onLoadingStatusChange` - Called when the status changes
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - An `<img>` once loaded; `ref` points to it
 */
export const AvatarImage = forwardRef<
  ComponentRef<typeof AvatarPrimitive.Image>,
  ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image ref={ref} className={cn(styles.avatarImage, className)} {...props} />
));

AvatarImage.displayName = 'AvatarImage';

/**
 * `AvatarFallback` is shown while there is no image, for example initials.
 *
 * ## Features
 * - Optional delay to avoid flashing
 *
 * ## Examples
 * ```tsx
 * <Avatar>
 *   <AvatarImage src='/sem.png' alt='Sem' />
 *   <AvatarFallback delayMs={300}>SA</AvatarFallback>
 * </Avatar>
 * ```
 *
 * ### Props
 * - `delayMs` - Delay before showing in ms (`number`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<span>` while the image is not shown
 */
export const AvatarFallback = forwardRef<
  ComponentRef<typeof AvatarPrimitive.Fallback>,
  ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(styles.avatarFallback, className)}
    {...props}
  />
));

AvatarFallback.displayName = 'AvatarFallback';
