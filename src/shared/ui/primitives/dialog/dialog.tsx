import { Dialog as DialogPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ReactNode } from 'react';
import { useDialogController } from '@sloi/headless-core';
import { cn } from '../../../lib/cn/cn';
import styles from './dialog.module.scss';

/**
 * Props of {@link Dialog}.
 *
 * ### Props
 * - `open`, `defaultOpen` - Open state (`boolean`)
 * - `onOpenChange` - Called when it opens or closes (`(open: boolean) => void`)
 * - `modal` - Blocks the page while open (`boolean`, defaults to `true`)
 */
export type DialogProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Root>;

/**
 * `Dialog` is a window over the page that holds the open state of its parts.
 *
 * ## Features
 * - Focus trap, Escape and outside click
 * - Controlled or uncontrolled
 * - Give it a `DialogTitle` for an accessible name
 *
 * ## Examples
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button>Open</Button>
 *   </DialogTrigger>
 *   <DialogPortal>
 *     <DialogOverlay />
 *     <DialogContent>
 *       <DialogTitle>Edit profile</DialogTitle>
 *       <DialogDescription>Changes are visible to your team.</DialogDescription>
 *       <DialogCloseButton />
 *     </DialogContent>
 *   </DialogPortal>
 * </Dialog>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Open state (`boolean`)
 * - `onOpenChange` - Called when it opens or closes (`(open: boolean) => void`)
 * - `modal` - Blocks the page (`boolean`, defaults to `true`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const Dialog = ({
  open,
  defaultOpen,
  onOpenChange,
  ...props
}: DialogProps) => {
  const controller = useDialogController({
    open,
    defaultOpen,
    onOpenChange
  });

  return (
    <DialogPrimitive.Root
      open={controller.open}
      onOpenChange={controller.onOpenChange}
      {...props}
    />
  );
};
Dialog.displayName = 'Dialog';

/**
 * `DialogTrigger` opens the dialog.
 *
 * ## Features
 * - Focus returns to it after closing
 *
 * ## Examples
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button>Open</Button>
 *   </DialogTrigger>
 *   <DialogPortal>
 *     <DialogOverlay />
 *     <DialogContent>
 *       <DialogTitle>Edit profile</DialogTitle>
 *       <DialogDescription>Changes are visible to your team.</DialogDescription>
 *       <DialogCloseButton />
 *     </DialogContent>
 *   </DialogPortal>
 * </Dialog>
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
export const DialogTrigger = DialogPrimitive.Trigger;
/**
 * `DialogPortal` renders the overlay and content outside the parent DOM tree.
 *
 * ## Features
 * - Avoids clipping
 *
 * ## Examples
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button>Open</Button>
 *   </DialogTrigger>
 *   <DialogPortal>
 *     <DialogOverlay />
 *     <DialogContent>
 *       <DialogTitle>Edit profile</DialogTitle>
 *       <DialogDescription>Changes are visible to your team.</DialogDescription>
 *       <DialogCloseButton />
 *     </DialogContent>
 *   </DialogPortal>
 * </Dialog>
 * ```
 *
 * ### Props
 * - `container` - Target element (defaults to `document.body`)
 * - `forceMount` - Keep it mounted for animations (`true`)
 *
 * ### Returns
 * - Its children, portaled
 */
export const DialogPortal = DialogPrimitive.Portal;
/**
 * `DialogClose` closes the dialog. Use it for your own buttons.
 *
 * ## Features
 * - Works with `asChild`
 *
 * ## Examples
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button>Open</Button>
 *   </DialogTrigger>
 *   <DialogPortal>
 *     <DialogOverlay />
 *     <DialogContent>
 *       <DialogTitle>Edit profile</DialogTitle>
 *       <DialogClose asChild>
 *         <Button variant='ghost'>Cancel</Button>
 *       </DialogClose>
 *     </DialogContent>
 *   </DialogPortal>
 * </Dialog>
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
export const DialogClose = DialogPrimitive.Close;

/**
 * `DialogOverlay` is the backdrop behind the content.
 *
 * ## Features
 * - Clicking it closes the dialog
 *
 * ## Examples
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button>Open</Button>
 *   </DialogTrigger>
 *   <DialogPortal>
 *     <DialogOverlay />
 *     <DialogContent>
 *       <DialogTitle>Edit profile</DialogTitle>
 *       <DialogDescription>Changes are visible to your team.</DialogDescription>
 *       <DialogCloseButton />
 *     </DialogContent>
 *   </DialogPortal>
 * </Dialog>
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
export const DialogOverlay = forwardRef<
  ComponentRef<typeof DialogPrimitive.Overlay>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay ref={ref} className={cn(styles.overlay, className)} {...props} />
));

DialogOverlay.displayName = 'DialogOverlay';

/**
 * `DialogContent` is the window itself.
 *
 * ## Features
 * - Traps focus while open
 * - Closes on Escape and outside interaction
 *
 * ## Examples
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button>Open</Button>
 *   </DialogTrigger>
 *   <DialogPortal>
 *     <DialogOverlay />
 *     <DialogContent>
 *       <DialogTitle>Edit profile</DialogTitle>
 *       <DialogDescription>Changes are visible to your team.</DialogDescription>
 *       <DialogCloseButton />
 *     </DialogContent>
 *   </DialogPortal>
 * </Dialog>
 * ```
 *
 * ### Props
 * - `onEscapeKeyDown`, `onOpenAutoFocus`, `onCloseAutoFocus` - Event handlers; `preventDefault` cancels the default
 * - `onPointerDownOutside`, `onInteractOutside` - Outside interaction
 * - `forceMount` - Keep it mounted
 *
 * ### Returns
 * - A `<div role="dialog">`; `ref` points to it
 */
export const DialogContent = forwardRef<
  ComponentRef<typeof DialogPrimitive.Content>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Content
    ref={ref}
    className={cn(styles.surfaceFloating, styles.dialogContent, className)}
    {...props}
  />
));

DialogContent.displayName = 'DialogContent';

/**
 * `DialogTitle` is the heading and the accessible name of the dialog.
 *
 * ## Features
 * - Linked through `aria-labelledby`
 *
 * ## Examples
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button>Open</Button>
 *   </DialogTrigger>
 *   <DialogPortal>
 *     <DialogOverlay />
 *     <DialogContent>
 *       <DialogTitle>Edit profile</DialogTitle>
 *       <DialogDescription>Changes are visible to your team.</DialogDescription>
 *       <DialogCloseButton />
 *     </DialogContent>
 *   </DialogPortal>
 * </Dialog>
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
export const DialogTitle = forwardRef<
  ComponentRef<typeof DialogPrimitive.Title>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} className={cn(styles.dialogTitle, className)} {...props} />
));

DialogTitle.displayName = 'DialogTitle';

/**
 * `DialogDescription` is the supporting text of the dialog.
 *
 * ## Features
 * - Linked through `aria-describedby`
 *
 * ## Examples
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button>Open</Button>
 *   </DialogTrigger>
 *   <DialogPortal>
 *     <DialogOverlay />
 *     <DialogContent>
 *       <DialogTitle>Edit profile</DialogTitle>
 *       <DialogDescription>Changes are visible to your team.</DialogDescription>
 *       <DialogCloseButton />
 *     </DialogContent>
 *   </DialogPortal>
 * </Dialog>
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
export const DialogDescription = forwardRef<
  ComponentRef<typeof DialogPrimitive.Description>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn(styles.dialogDescription, className)}
    {...props}
  />
));

DialogDescription.displayName = 'DialogDescription';

/**
 * Props of {@link DialogCloseButton}.
 *
 * ### Props
 * - `icon` - Custom icon (`ReactNode`)
 * - `label` - Accessible name (`string`)
 * - Radix `Dialog.Close` props except `asChild`
 */
export type DialogCloseButtonProps = Omit<
  ComponentPropsWithoutRef<typeof DialogPrimitive.Close>,
  'asChild'
> & {
  /**
   * Custom icon instead of the cross.
   */
  icon?: ReactNode;
  /**
   * Accessible name of the button.
   * @default 'Close dialog'
   */
  label?: string;
};

/**
 * `DialogCloseButton` is a ready close button with a cross and an accessible name.
 *
 * ## Features
 * - Custom icon or children
 *
 * ## Examples
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button>Open</Button>
 *   </DialogTrigger>
 *   <DialogPortal>
 *     <DialogOverlay />
 *     <DialogContent>
 *       <DialogTitle>Edit profile</DialogTitle>
 *       <DialogDescription>Changes are visible to your team.</DialogDescription>
 *       <DialogCloseButton />
 *     </DialogContent>
 *   </DialogPortal>
 * </Dialog>
 * ```
 *
 * ### Props
 * - `label` - Accessible name (`string`, defaults to `'Close dialog'`)
 * - `icon` - Custom icon (`ReactNode`)
 * - `children` - Replaces the icon
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const DialogCloseButton = forwardRef<
  ComponentRef<typeof DialogPrimitive.Close>,
  DialogCloseButtonProps
>(({ className, icon, label = 'Close dialog', children, ...props }, ref) => (
  <DialogPrimitive.Close
    ref={ref}
    className={cn(styles.dialogCloseButton, className)}
    aria-label={label}
    {...props}
  >
    {children ?? icon ?? <span aria-hidden>×</span>}
  </DialogPrimitive.Close>
));

DialogCloseButton.displayName = 'DialogCloseButton';
