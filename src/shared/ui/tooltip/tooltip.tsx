import { Tooltip as TooltipPrimitive } from 'radix-ui';
import {
  createContext,
  forwardRef,
  useContext,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ReactElement,
  type ReactNode
} from 'react';
import { useTooltipController } from '@sloi/headless-core';
import { cn } from '../../lib/cn/cn';
import styles from './tooltip.module.scss';

type TooltipPrimitiveContentProps = Omit<
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>,
  'children' | 'className'
>;

/**
 * Props of {@link Tooltip}.
 *
 * ### Props
 * - `children` - The trigger: one element that forwards `ref` and props.
 * - `content` - Content of the tooltip (`ReactNode`).
 * - `className` - Class of the tooltip panel.
 * - `arrowClassName` - Class of the arrow.
 * - `showArrow` - Shows the arrow.
 * - `open` - Controlled open state.
 * - `defaultOpen` - Initial open state when uncontrolled.
 * - `onOpenChange` - Called when the tooltip opens or closes.
 * - `delayDuration` - Delay before opening in ms. Under a `TooltipProvider` its value applies by default.
 * - `skipDelayDuration` - Time window in which the next tooltip opens without delay. Ignored under a `TooltipProvider`; set it there.
 * - `disableHoverableContent` - Closes the tooltip when the pointer leaves the trigger.
 * - `container` - Element to portal into.
 * - Other Radix `Tooltip.Content` props such as `side`, `align` and `sideOffset` (defaults to `8`)
 */
export type TooltipProps = TooltipPrimitiveContentProps & {
  /**
   * The trigger: one element that forwards `ref` and props.
   */
  children: ReactElement;
  /**
   * Content of the tooltip (`ReactNode`).
   */
  content: ReactNode;
  /**
   * Class of the tooltip panel.
   */
  className?: string;
  /**
   * Class of the arrow.
   */
  arrowClassName?: string;
  /**
   * Shows the arrow.
   * @default true
   */
  showArrow?: boolean;
  /**
   * Controlled open state.
   */
  open?: boolean;
  /**
   * Initial open state when uncontrolled.
   */
  defaultOpen?: boolean;
  /**
   * Called when the tooltip opens or closes.
   */
  onOpenChange?: (open: boolean) => void;
  /**
   * Delay before opening in ms. Under a `TooltipProvider` its value applies by default.
   * @default 250
   */
  delayDuration?: number;
  /**
   * Time window in which the next tooltip opens without delay. Ignored under a `TooltipProvider`; set it there.
   */
  skipDelayDuration?: number;
  /**
   * Closes the tooltip when the pointer leaves the trigger.
   */
  disableHoverableContent?: boolean;
  /**
   * Element to portal into.
   * @default document.body
   */
  container?: ComponentPropsWithoutRef<typeof TooltipPrimitive.Portal>['container'];
};

// Lets `Tooltip` know that a shared provider exists.
const TooltipProviderPresenceContext = createContext(false);

/**
 * `TooltipProvider` shares delays between tooltips. Put it once near the root of the app.
 *
 * ## Features
 * - After one tooltip, the next one opens without delay
 * - `Tooltip` reuses it instead of creating its own
 *
 * ## Examples
 * ```tsx
 * <TooltipProvider delayDuration={300}>
 *   <Tooltip content='Save'>
 *     <Button>S</Button>
 *   </Tooltip>
 * </TooltipProvider>
 * ```
 *
 * ### Props
 * - `delayDuration` - Delay before opening in ms (`number`, defaults to `700`)
 * - `skipDelayDuration` - Window without delay in ms (`number`, defaults to `300`)
 * - `disableHoverableContent` - Closes when the pointer leaves the trigger (`boolean`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const TooltipProvider = ({
  children,
  ...props
}: ComponentPropsWithoutRef<typeof TooltipPrimitive.Provider>) => (
  <TooltipPrimitive.Provider {...props}>
    <TooltipProviderPresenceContext.Provider value>{children}</TooltipProviderPresenceContext.Provider>
  </TooltipPrimitive.Provider>
);

TooltipProvider.displayName = 'TooltipProvider';
/**
 * `TooltipRoot` holds the open state of a tooltip built from parts. It needs a `TooltipProvider` above it.
 *
 * ## Features
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <TooltipProvider>
 *   <TooltipRoot>
 *     <TooltipTrigger asChild>
 *       <Button>Save</Button>
 *     </TooltipTrigger>
 *     <TooltipPortal>
 *       <TooltipContent>
 *         Ctrl+S
 *       </TooltipContent>
 *     </TooltipPortal>
 *   </TooltipRoot>
 * </TooltipProvider>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Open state (`boolean`)
 * - `onOpenChange` - Called when it changes
 * - `delayDuration` - Delay before opening in ms (`number`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const TooltipRoot = TooltipPrimitive.Root;
/**
 * `TooltipPortal` renders the tooltip outside the parent DOM tree.
 *
 * ## Features
 * - Avoids clipping by `overflow` and stacking contexts
 *
 * ## Examples
 * ```tsx
 * <TooltipProvider>
 *   <TooltipRoot>
 *     <TooltipTrigger asChild>
 *       <Button>Save</Button>
 *     </TooltipTrigger>
 *     <TooltipPortal>
 *       <TooltipContent>
 *         Ctrl+S
 *       </TooltipContent>
 *     </TooltipPortal>
 *   </TooltipRoot>
 * </TooltipProvider>
 * ```
 *
 * ### Props
 * - `container` - Element to render into (defaults to `document.body`)
 * - `forceMount` - Keeps it mounted for animations (`true`)
 *
 * ### Returns
 * - Its children, portaled into the container
 */
export const TooltipPortal = TooltipPrimitive.Portal;

/**
 * `TooltipTrigger` is the element that shows the tooltip on hover and focus.
 *
 * ## Features
 * - Works with your own element through `asChild`
 *
 * ## Examples
 * ```tsx
 * <TooltipProvider>
 *   <TooltipRoot>
 *     <TooltipTrigger asChild>
 *       <Button>Save</Button>
 *     </TooltipTrigger>
 *     <TooltipPortal>
 *       <TooltipContent>
 *         Ctrl+S
 *       </TooltipContent>
 *     </TooltipPortal>
 *   </TooltipRoot>
 * </TooltipProvider>
 * ```
 *
 * ### Props
 * - `asChild` - Use the child element (`boolean`)
 * - Native `<button>` attributes
 *
 * ### Returns
 * - A `<button>` or the child element; `ref` points to it
 */
export const TooltipTrigger = forwardRef<
  ComponentRef<typeof TooltipPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Trigger>
>((props, ref) => <TooltipPrimitive.Trigger ref={ref} {...props} />);

TooltipTrigger.displayName = 'TooltipTrigger';

/**
 * `TooltipContent` is the floating panel of a tooltip.
 *
 * ## Features
 * - Positions itself next to the trigger and avoids collisions
 *
 * ## Examples
 * ```tsx
 * <TooltipProvider>
 *   <TooltipRoot>
 *     <TooltipTrigger asChild>
 *       <Button>Save</Button>
 *     </TooltipTrigger>
 *     <TooltipPortal>
 *       <TooltipContent>
 *         Ctrl+S
 *       </TooltipContent>
 *     </TooltipPortal>
 *   </TooltipRoot>
 * </TooltipProvider>
 * ```
 *
 * ### Props
 * - `side` - `'top' | 'right' | 'bottom' | 'left'`, defaults to `'top'`
 * - `align` - Alignment to the trigger (defaults to `'center'`)
 * - `sideOffset` - Distance from the trigger in px (`number`, defaults to `8`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div>` with the tooltip; `ref` points to it
 */
export const TooltipContent = forwardRef<
  ComponentRef<typeof TooltipPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 8, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(styles.content, className)}
    {...props}
  />
));

TooltipContent.displayName = 'TooltipContent';

/**
 * `TooltipArrow` is the arrow that points to the trigger. Place it inside `TooltipContent`.
 *
 * ## Features
 * - Follows the side of the content
 *
 * ## Examples
 * ```tsx
 * <TooltipProvider>
 *   <TooltipRoot>
 *     <TooltipTrigger asChild>
 *       <Button>Save</Button>
 *     </TooltipTrigger>
 *     <TooltipPortal>
 *       <TooltipContent>
 *         Ctrl+S
 *         <TooltipArrow />
 *       </TooltipContent>
 *     </TooltipPortal>
 *   </TooltipRoot>
 * </TooltipProvider>
 * ```
 *
 * ### Props
 * - `width`, `height` - Size in px (`number`)
 * - `className` - Extra class
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const TooltipArrow = forwardRef<
  ComponentRef<typeof TooltipPrimitive.Arrow>,
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <TooltipPrimitive.Arrow ref={ref} className={cn(styles.arrow, className)} {...props} />
));

TooltipArrow.displayName = 'TooltipArrow';

/**
 * `Tooltip` shows a short hint when the trigger is hovered or focused.
 *
 * ## Features
 * - One component instead of five parts
 * - Works with or without a shared `TooltipProvider`
 * - Arrow and portal built in
 *
 * ## Examples
 * ```tsx
 * <Tooltip content='Save the file' side='right'>
 *   <Button>Save</Button>
 * </Tooltip>
 * ```
 *
 * ### Props
 * - `children` - The trigger: one element that forwards `ref` and props.
 * - `content` - Content of the tooltip (`ReactNode`).
 * - `className` - Class of the tooltip panel.
 * - `arrowClassName` - Class of the arrow.
 * - `showArrow` - Shows the arrow.
 * - `open` - Controlled open state.
 * - `defaultOpen` - Initial open state when uncontrolled.
 * - `onOpenChange` - Called when the tooltip opens or closes.
 * - `delayDuration` - Delay before opening in ms. Under a `TooltipProvider` its value applies by default.
 * - `skipDelayDuration` - Time window in which the next tooltip opens without delay. Ignored under a `TooltipProvider`; set it there.
 * - `disableHoverableContent` - Closes the tooltip when the pointer leaves the trigger.
 * - `container` - Element to portal into.
 * - Other Radix `Tooltip.Content` props such as `side`, `align` and `sideOffset` (defaults to `8`)
 *
 * ### Returns
 * - The trigger element plus a portaled tooltip; it does not forward `ref`
 */
export const Tooltip = ({
  children,
  content,
  className,
  arrowClassName,
  showArrow = true,
  open,
  defaultOpen,
  onOpenChange,
  delayDuration,
  skipDelayDuration,
  disableHoverableContent,
  container,
  sideOffset = 8,
  ...contentProps
}: TooltipProps) => {
  const hasSharedProvider = useContext(TooltipProviderPresenceContext);
  const controller = useTooltipController({
    open,
    defaultOpen,
    onOpenChange,
    delayDuration,
    skipDelayDuration,
    disableHoverableContent
  });

  const tooltip = (
    <TooltipRoot
      open={controller.open}
      onOpenChange={controller.onOpenChange}
      // Under a shared provider the delay comes from it unless the tooltip sets its own.
      delayDuration={hasSharedProvider ? delayDuration : controller.delayDuration}
      disableHoverableContent={controller.disableHoverableContent}
    >
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipPortal container={container}>
        <TooltipContent sideOffset={sideOffset} className={className} {...contentProps}>
          {content}
          {showArrow && <TooltipArrow className={arrowClassName} />}
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  );

  if (hasSharedProvider) {
    return tooltip;
  }

  return (
    <TooltipProvider
      delayDuration={controller.delayDuration}
      skipDelayDuration={controller.skipDelayDuration}
      disableHoverableContent={controller.disableHoverableContent}
    >
      {tooltip}
    </TooltipProvider>
  );
};

Tooltip.displayName = 'Tooltip';
