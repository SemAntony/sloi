import { Toast as ToastPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './toast.module.scss';

/**
 * `ToastProvider` holds shared settings of toasts. Wrap the toasts and the viewport in it.
 *
 * ## Features
 * - There is no `toast()` function: keep the list of toasts in your own state
 *
 * ## Examples
 * ```tsx
 * <ToastProvider>
 *   <Toast open={open} onOpenChange={setOpen}>
 *     <ToastTitle>Saved</ToastTitle>
 *     <ToastDescription>Your changes are stored.</ToastDescription>
 *     <ToastAction altText='Press F8 to undo' onClick={save}>
 *       Undo
 *     </ToastAction>
 *     <ToastClose aria-label='Close'>x</ToastClose>
 *   </Toast>
 *   <ToastViewport />
 * </ToastProvider>
 * ```
 *
 * ### Props
 * - `duration` - Time on screen in ms (`number`, defaults to `5000`)
 * - `label` - Name of a toast for screen readers (defaults to `'Notification'`)
 * - `swipeDirection` - `'right'` (default), `'left'`, `'up'` or `'down'`
 * - `swipeThreshold` - Swipe distance in px (`number`, defaults to `50`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const ToastProvider = ToastPrimitive.Provider;

/**
 * `ToastViewport` is the place on screen where toasts appear.
 *
 * ## Features
 * - Focused with the F8 key
 *
 * ## Examples
 * ```tsx
 * <ToastProvider>
 *   <Toast open={open} onOpenChange={setOpen}>
 *     <ToastTitle>Saved</ToastTitle>
 *     <ToastDescription>Your changes are stored.</ToastDescription>
 *     <ToastAction altText='Press F8 to undo' onClick={save}>
 *       Undo
 *     </ToastAction>
 *     <ToastClose aria-label='Close'>x</ToastClose>
 *   </Toast>
 *   <ToastViewport />
 * </ToastProvider>
 * ```
 *
 * ### Props
 * - `hotkey` - Keys that focus it (`string[]`)
 * - `label` - Accessible name
 * - `className` - Extra class
 *
 * ### Returns
 * - An `<ol>` in a region; `ref` points to the `<ol>`
 */
export const ToastViewport = forwardRef<
  ComponentRef<typeof ToastPrimitive.Viewport>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Viewport ref={ref} className={cn(styles.toastViewport, className)} {...props} />
));

ToastViewport.displayName = 'ToastViewport';

/**
 * `Toast` is a short message that disappears by itself.
 *
 * ## Features
 * - Pauses on hover and focus
 * - Swipe to dismiss
 *
 * ## Examples
 * ```tsx
 * <ToastProvider>
 *   <Toast open={open} onOpenChange={setOpen}>
 *     <ToastTitle>Saved</ToastTitle>
 *     <ToastDescription>Your changes are stored.</ToastDescription>
 *     <ToastAction altText='Press F8 to undo' onClick={save}>
 *       Undo
 *     </ToastAction>
 *     <ToastClose aria-label='Close'>x</ToastClose>
 *   </Toast>
 *   <ToastViewport />
 * </ToastProvider>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen`, `onOpenChange` - Visibility
 * - `duration` - Time on screen in ms (`number`), overrides the provider
 * - `type` - `'foreground'` (default, announced at once) or `'background'`
 * - `onSwipeEnd`, `onEscapeKeyDown`, `onPause`, `onResume` - Events
 *
 * ### Returns
 * - An `<li>` rendered in the viewport; `ref` points to it
 */
export const Toast = forwardRef<
  ComponentRef<typeof ToastPrimitive.Root>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Root>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Root ref={ref} className={cn(styles.toastRoot, className)} {...props} />
));

Toast.displayName = 'Toast';
/**
 * `ToastRoot` is an alias of `Toast`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <ToastProvider>
 *   <ToastRoot open={open} onOpenChange={setOpen}>
 *     <ToastTitle>Saved</ToastTitle>
 *     <ToastDescription>Your changes are stored.</ToastDescription>
 *     <ToastAction altText='Press F8 to undo' onClick={save}>
 *       Undo
 *     </ToastAction>
 *     <ToastClose aria-label='Close'>x</ToastClose>
 *   </ToastRoot>
 *   <ToastViewport />
 * </ToastProvider>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen`, `onOpenChange` - Visibility
 * - `duration` - Time on screen in ms (`number`), overrides the provider
 * - `type` - `'foreground'` (default, announced at once) or `'background'`
 * - `onSwipeEnd`, `onEscapeKeyDown`, `onPause`, `onResume` - Events
 *
 * ### Returns
 * - An `<li>` rendered in the viewport; `ref` points to it
 */
export const ToastRoot = Toast;

/**
 * `ToastTitle` is the heading of a toast.
 *
 * ## Features
 * - Part of the announcement
 *
 * ## Examples
 * ```tsx
 * <ToastProvider>
 *   <Toast open={open} onOpenChange={setOpen}>
 *     <ToastTitle>Saved</ToastTitle>
 *     <ToastDescription>Your changes are stored.</ToastDescription>
 *     <ToastAction altText='Press F8 to undo' onClick={save}>
 *       Undo
 *     </ToastAction>
 *     <ToastClose aria-label='Close'>x</ToastClose>
 *   </Toast>
 *   <ToastViewport />
 * </ToastProvider>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const ToastTitle = forwardRef<
  ComponentRef<typeof ToastPrimitive.Title>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Title ref={ref} className={cn(styles.toastTitle, className)} {...props} />
));

ToastTitle.displayName = 'ToastTitle';

/**
 * `ToastDescription` is the text of a toast.
 *
 * ## Features
 * - Part of the announcement
 *
 * ## Examples
 * ```tsx
 * <ToastProvider>
 *   <Toast open={open} onOpenChange={setOpen}>
 *     <ToastTitle>Saved</ToastTitle>
 *     <ToastDescription>Your changes are stored.</ToastDescription>
 *     <ToastAction altText='Press F8 to undo' onClick={save}>
 *       Undo
 *     </ToastAction>
 *     <ToastClose aria-label='Close'>x</ToastClose>
 *   </Toast>
 *   <ToastViewport />
 * </ToastProvider>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const ToastDescription = forwardRef<
  ComponentRef<typeof ToastPrimitive.Description>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Description
    ref={ref}
    className={cn(styles.toastDescription, className)}
    {...props}
  />
));

ToastDescription.displayName = 'ToastDescription';

/**
 * `ToastAction` is a button of a toast. Clicking it also closes the toast.
 *
 * ## Features
 * - Screen readers get `altText` instead of the button
 *
 * ## Examples
 * ```tsx
 * <ToastProvider>
 *   <Toast open={open} onOpenChange={setOpen}>
 *     <ToastTitle>Saved</ToastTitle>
 *     <ToastDescription>Your changes are stored.</ToastDescription>
 *     <ToastAction altText='Press F8 to undo' onClick={save}>
 *       Undo
 *     </ToastAction>
 *     <ToastClose aria-label='Close'>x</ToastClose>
 *   </Toast>
 *   <ToastViewport />
 * </ToastProvider>
 * ```
 *
 * ### Props
 * - `altText` - Another way to do the action (`string`, required)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const ToastAction = forwardRef<
  ComponentRef<typeof ToastPrimitive.Action>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Action ref={ref} className={cn(styles.toastAction, className)} {...props} />
));

ToastAction.displayName = 'ToastAction';

/**
 * `ToastClose` closes the toast.
 *
 * ## Features
 * - Give an icon button an accessible name
 *
 * ## Examples
 * ```tsx
 * <ToastProvider>
 *   <Toast open={open} onOpenChange={setOpen}>
 *     <ToastTitle>Saved</ToastTitle>
 *     <ToastDescription>Your changes are stored.</ToastDescription>
 *     <ToastAction altText='Press F8 to undo' onClick={save}>
 *       Undo
 *     </ToastAction>
 *     <ToastClose aria-label='Close'>x</ToastClose>
 *   </Toast>
 *   <ToastViewport />
 * </ToastProvider>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const ToastClose = forwardRef<
  ComponentRef<typeof ToastPrimitive.Close>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Close ref={ref} className={cn(styles.toastClose, className)} {...props} />
));

ToastClose.displayName = 'ToastClose';
