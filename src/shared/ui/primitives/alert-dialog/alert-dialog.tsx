import { AlertDialog as AlertDialogPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './alert-dialog.module.scss';

/**
 * `AlertDialog` interrupts the user to confirm an important action.
 *
 * ## Features
 * - Outside clicks do not close it
 * - Focus starts on `AlertDialogCancel`
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button>Open</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogPortal>
 *     <AlertDialogOverlay />
 *     <AlertDialogContent>
 *       <AlertDialogTitle>Delete project?</AlertDialogTitle>
 *       <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *       <AlertDialogCancel>Cancel</AlertDialogCancel>
 *       <AlertDialogAction onClick={save}>Delete</AlertDialogAction>
 *     </AlertDialogContent>
 *   </AlertDialogPortal>
 * </AlertDialog>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Open state (`boolean`)
 * - `onOpenChange` - Called when it opens or closes (`(open: boolean) => void`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const AlertDialog = AlertDialogPrimitive.Root;
/**
 * `AlertDialogTrigger` opens the alert dialog.
 *
 * ## Features
 * - Focus returns to it after closing
 *
 * ## Examples
 * ```tsx
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button>Open</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogPortal>
 *     <AlertDialogOverlay />
 *     <AlertDialogContent>
 *       <AlertDialogTitle>Delete project?</AlertDialogTitle>
 *       <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *       <AlertDialogCancel>Cancel</AlertDialogCancel>
 *       <AlertDialogAction onClick={save}>Delete</AlertDialogAction>
 *     </AlertDialogContent>
 *   </AlertDialogPortal>
 * </AlertDialog>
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
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
/**
 * `AlertDialogPortal` renders the overlay and content outside the parent DOM tree.
 *
 * ## Features
 * - Avoids clipping
 *
 * ## Examples
 * ```tsx
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button>Open</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogPortal>
 *     <AlertDialogOverlay />
 *     <AlertDialogContent>
 *       <AlertDialogTitle>Delete project?</AlertDialogTitle>
 *       <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *       <AlertDialogCancel>Cancel</AlertDialogCancel>
 *       <AlertDialogAction onClick={save}>Delete</AlertDialogAction>
 *     </AlertDialogContent>
 *   </AlertDialogPortal>
 * </AlertDialog>
 * ```
 *
 * ### Props
 * - `container` - Target element (defaults to `document.body`)
 * - `forceMount` - Keep it mounted for animations (`true`)
 *
 * ### Returns
 * - Its children, portaled
 */
export const AlertDialogPortal = AlertDialogPrimitive.Portal;

/**
 * `AlertDialogOverlay` is the backdrop behind the content.
 *
 * ## Features
 * - Clicking it does not close the dialog
 *
 * ## Examples
 * ```tsx
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button>Open</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogPortal>
 *     <AlertDialogOverlay />
 *     <AlertDialogContent>
 *       <AlertDialogTitle>Delete project?</AlertDialogTitle>
 *       <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *       <AlertDialogCancel>Cancel</AlertDialogCancel>
 *       <AlertDialogAction onClick={save}>Delete</AlertDialogAction>
 *     </AlertDialogContent>
 *   </AlertDialogPortal>
 * </AlertDialog>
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
export const AlertDialogOverlay = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Overlay>,
  ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Overlay ref={ref} className={cn(styles.overlay, className)} {...props} />
));

AlertDialogOverlay.displayName = 'AlertDialogOverlay';

/**
 * `AlertDialogContent` is the confirmation window.
 *
 * ## Features
 * - Traps focus
 * - Escape closes it
 *
 * ## Examples
 * ```tsx
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button>Open</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogPortal>
 *     <AlertDialogOverlay />
 *     <AlertDialogContent>
 *       <AlertDialogTitle>Delete project?</AlertDialogTitle>
 *       <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *       <AlertDialogCancel>Cancel</AlertDialogCancel>
 *       <AlertDialogAction onClick={save}>Delete</AlertDialogAction>
 *     </AlertDialogContent>
 *   </AlertDialogPortal>
 * </AlertDialog>
 * ```
 *
 * ### Props
 * - `onEscapeKeyDown`, `onOpenAutoFocus`, `onCloseAutoFocus` - Event handlers; `preventDefault` cancels the default
 * - `forceMount` - Keep it mounted
 *
 * ### Returns
 * - A `<div role="alertdialog">`; `ref` points to it
 */
export const AlertDialogContent = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Content>,
  ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Content
    ref={ref}
    className={cn(styles.surfaceFloating, styles.dialogContent, className)}
    {...props}
  />
));

AlertDialogContent.displayName = 'AlertDialogContent';

/**
 * `AlertDialogTitle` is the question and the accessible name of the dialog.
 *
 * ## Features
 * - Required for accessibility
 *
 * ## Examples
 * ```tsx
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button>Open</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogPortal>
 *     <AlertDialogOverlay />
 *     <AlertDialogContent>
 *       <AlertDialogTitle>Delete project?</AlertDialogTitle>
 *       <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *       <AlertDialogCancel>Cancel</AlertDialogCancel>
 *       <AlertDialogAction onClick={save}>Delete</AlertDialogAction>
 *     </AlertDialogContent>
 *   </AlertDialogPortal>
 * </AlertDialog>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - An `<h2>`; `ref` points to it
 */
export const AlertDialogTitle = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Title>,
  ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Title ref={ref} className={cn(styles.dialogTitle, className)} {...props} />
));

AlertDialogTitle.displayName = 'AlertDialogTitle';

/**
 * `AlertDialogDescription` explains the consequences of the action.
 *
 * ## Features
 * - Linked through `aria-describedby`
 *
 * ## Examples
 * ```tsx
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button>Open</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogPortal>
 *     <AlertDialogOverlay />
 *     <AlertDialogContent>
 *       <AlertDialogTitle>Delete project?</AlertDialogTitle>
 *       <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *       <AlertDialogCancel>Cancel</AlertDialogCancel>
 *       <AlertDialogAction onClick={save}>Delete</AlertDialogAction>
 *     </AlertDialogContent>
 *   </AlertDialogPortal>
 * </AlertDialog>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<p>`; `ref` points to it
 */
export const AlertDialogDescription = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Description>,
  ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Description
    ref={ref}
    className={cn(styles.dialogDescription, className)}
    {...props}
  />
));

AlertDialogDescription.displayName = 'AlertDialogDescription';

/**
 * `AlertDialogAction` confirms the action and closes the dialog.
 *
 * ## Features
 * - Styled as the main button
 *
 * ## Examples
 * ```tsx
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button>Open</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogPortal>
 *     <AlertDialogOverlay />
 *     <AlertDialogContent>
 *       <AlertDialogTitle>Delete project?</AlertDialogTitle>
 *       <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *       <AlertDialogCancel>Cancel</AlertDialogCancel>
 *       <AlertDialogAction onClick={save}>Delete</AlertDialogAction>
 *     </AlertDialogContent>
 *   </AlertDialogPortal>
 * </AlertDialog>
 * ```
 *
 * ### Props
 * - `onClick` - Run the action here
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const AlertDialogAction = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Action>,
  ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Action ref={ref} className={cn(styles.baseButton, styles.actionButton, className)} {...props} />
));

AlertDialogAction.displayName = 'AlertDialogAction';

/**
 * `AlertDialogCancel` closes the dialog without doing the action.
 *
 * ## Features
 * - Receives focus when the dialog opens
 *
 * ## Examples
 * ```tsx
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button>Open</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogPortal>
 *     <AlertDialogOverlay />
 *     <AlertDialogContent>
 *       <AlertDialogTitle>Delete project?</AlertDialogTitle>
 *       <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *       <AlertDialogCancel>Cancel</AlertDialogCancel>
 *       <AlertDialogAction onClick={save}>Delete</AlertDialogAction>
 *     </AlertDialogContent>
 *   </AlertDialogPortal>
 * </AlertDialog>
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
export const AlertDialogCancel = forwardRef<
  ComponentRef<typeof AlertDialogPrimitive.Cancel>,
  ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Cancel ref={ref} className={cn(styles.baseButton, styles.cancelButton, className)} {...props} />
));

AlertDialogCancel.displayName = 'AlertDialogCancel';
