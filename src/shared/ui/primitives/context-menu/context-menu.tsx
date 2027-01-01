import { ContextMenu as ContextMenuPrimitive } from 'radix-ui';
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type HTMLAttributes,
  type ReactNode
} from 'react';
import { cn } from '../../../lib/cn/cn';
import { CheckIcon, ChevronRightIcon, DotIcon } from '../_internal/common';
import styles from './context-menu.module.scss';

/**
 * `ContextMenu` is a menu opened by a right click or a long press.
 *
 * ## Features
 * - Opens at the pointer position
 * - Keyboard navigation, submenus, checkbox and radio items
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuItem onSelect={save}>Save</ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `onOpenChange` - Called when the menu opens or closes (`(open: boolean) => void`)
 * - `modal` - Blocks interaction outside while open (`boolean`, defaults to `true`)
 * - `dir` - Reading direction (`'ltr' | 'rtl'`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const ContextMenu = ContextMenuPrimitive.Root;
/**
 * `ContextMenuRoot` is an alias of `ContextMenu`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <ContextMenuRoot>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuItem onSelect={save}>Save</ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenuRoot>
 * ```
 *
 * ### Props
 * - `onOpenChange` - Called when the menu opens or closes (`(open: boolean) => void`)
 * - `modal` - Blocks interaction outside while open (`boolean`, defaults to `true`)
 * - `dir` - Reading direction (`'ltr' | 'rtl'`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const ContextMenuRoot = ContextMenuPrimitive.Root;
/**
 * `ContextMenuPortal` renders menu content outside the parent DOM tree.
 *
 * ## Features
 * - Avoids clipping by `overflow`
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuItem onSelect={save}>Save</ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `container` - Target element (defaults to `document.body`)
 * - `forceMount` - Keep it mounted (`true`)
 *
 * ### Returns
 * - Its children, portaled
 */
export const ContextMenuPortal = ContextMenuPrimitive.Portal;
/**
 * `ContextMenuGroup` groups related items.
 *
 * ## Features
 * - One group for assistive technology
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuGroup>
 *         <ContextMenuItem>Cut</ContextMenuItem>
 *         <ContextMenuItem>Copy</ContextMenuItem>
 *       </ContextMenuGroup>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div role="group">`
 */
export const ContextMenuGroup = ContextMenuPrimitive.Group;
/**
 * `ContextMenuSub` holds the open state of a submenu.
 *
 * ## Features
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuSub>
 *         <ContextMenuSubTrigger>Share</ContextMenuSubTrigger>
 *         <ContextMenuPortal>
 *           <ContextMenuSubContent>
 *             <ContextMenuItem>Copy link</ContextMenuItem>
 *           </ContextMenuSubContent>
 *         </ContextMenuPortal>
 *       </ContextMenuSub>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Submenu state (`boolean`)
 * - `onOpenChange` - Called when it changes
 *
 * ### Returns
 * - No DOM element of its own
 */
export const ContextMenuSub = ContextMenuPrimitive.Sub;
/**
 * `ContextMenuRadioGroup` lets the user pick one of several radio items.
 *
 * ## Features
 * - Single selection
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuRadioGroup value={theme} onValueChange={setTheme}>
 *         <ContextMenuRadioItem value='light'>Light</ContextMenuRadioItem>
 *         <ContextMenuRadioItem value='dark'>Dark</ContextMenuRadioItem>
 *       </ContextMenuRadioGroup>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `value` - Selected value (`string`)
 * - `onValueChange` - Called with the new value
 *
 * ### Returns
 * - A `<div role="group">`
 */
export const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;

/**
 * `ContextMenuTrigger` is the area that opens the menu on a right click or a long press.
 *
 * ## Features
 * - Works with `asChild`
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuItem onSelect={save}>Save</ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `disabled` - Keeps the native browser menu (`boolean`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const ContextMenuTrigger = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Trigger
    ref={ref}
    className={cn(styles.menuTrigger, className)}
    {...props}
  />
));

ContextMenuTrigger.displayName = 'ContextMenuTrigger';

/**
 * `ContextMenuContent` is the panel with the menu items. Place it inside the portal.
 *
 * ## Features
 * - Avoids collisions with the viewport
 * - Closes on Escape and outside clicks
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuItem onSelect={save}>Save</ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `alignOffset` - Offset in px (`number`)
 * - `loop` - Wraps keyboard focus (`boolean`, defaults to `false`)
 * - `onCloseAutoFocus`, `onEscapeKeyDown`, `onPointerDownOutside` - Event handlers
 *
 * ### Returns
 * - A `<div role="menu">`; `ref` points to it
 */
export const ContextMenuContent = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Content>,
  ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Content
    ref={ref}
    className={cn(styles.surfaceFloating, styles.menuContent, className)}
    {...props}
  />
));

ContextMenuContent.displayName = 'ContextMenuContent';

/**
 * `ContextMenuSubContent` is the panel of a submenu.
 *
 * ## Features
 * - Closes with the arrow key that points back
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuSub>
 *         <ContextMenuSubTrigger>Share</ContextMenuSubTrigger>
 *         <ContextMenuPortal>
 *           <ContextMenuSubContent>
 *             <ContextMenuItem>Copy link</ContextMenuItem>
 *           </ContextMenuSubContent>
 *         </ContextMenuPortal>
 *       </ContextMenuSub>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `sideOffset` - Distance in px (`number`, defaults to `4`)
 * - `loop` - Wraps keyboard focus (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div role="menu">`; `ref` points to it
 */
export const ContextMenuSubContent = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.SubContent>,
  ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <ContextMenuPrimitive.SubContent
    ref={ref}
    className={cn(styles.surfaceFloating, styles.menuSubContent, className)}
    sideOffset={sideOffset}
    {...props}
  />
));

ContextMenuSubContent.displayName = 'ContextMenuSubContent';

/**
 * Props of {@link ContextMenuItem}.
 *
 * ### Props
 * - `inset` - Aligns with checkbox and radio items (`boolean`)
 * - Radix `Item` props such as `onSelect` and `disabled`
 */
export type ContextMenuItemProps = ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item> & {
  /**
   * Aligns the text with checkbox and radio items.
   * @default false
   */
  inset?: boolean;
};

/**
 * `ContextMenuItem` is one action of the menu.
 *
 * ## Features
 * - Activates with a click, Enter or Space
 * - Closes the menu after selection
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuItem onSelect={save}>Save</ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `onSelect` - Called on activation; `preventDefault` keeps the menu open
 * - `disabled` - Disables the item (`boolean`)
 * - `inset` - Aligns with checkbox and radio items (`boolean`)
 * - `textValue` - Typeahead text (`string`)
 * - `asChild` - Use the child element (`boolean`)
 *
 * ### Returns
 * - A `<div role="menuitem">`; `ref` points to it
 */
export const ContextMenuItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Item>,
  ContextMenuItemProps
>(({ className, inset, ...props }, ref) => (
  <ContextMenuPrimitive.Item
    ref={ref}
    className={cn(styles.menuItem, inset && styles.menuInset, className)}
    {...props}
  />
));

ContextMenuItem.displayName = 'ContextMenuItem';

/**
 * Props of {@link ContextMenuLabel}.
 *
 * ### Props
 * - `inset` - Aligns with checkbox and radio items (`boolean`)
 * - Radix `Label` props
 */
export type ContextMenuLabelProps = ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label> & {
  /**
   * Aligns the text with checkbox and radio items.
   * @default false
   */
  inset?: boolean;
};

/**
 * `ContextMenuLabel` is a heading of a menu section.
 *
 * ## Features
 * - Not focusable
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuLabel>Account</ContextMenuLabel>
 *       <ContextMenuItem onSelect={save}>Save</ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `inset` - Aligns with checkbox and radio items (`boolean`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const ContextMenuLabel = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Label>,
  ContextMenuLabelProps
>(({ className, inset, ...props }, ref) => (
  <ContextMenuPrimitive.Label
    ref={ref}
    className={cn(styles.menuLabel, inset && styles.menuInset, className)}
    {...props}
  />
));

ContextMenuLabel.displayName = 'ContextMenuLabel';

/**
 * `ContextMenuSeparator` is a line between sections.
 *
 * ## Features
 * - Skipped by the keyboard
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuItem onSelect={save}>Save</ContextMenuItem>
 *       <ContextMenuSeparator />
 *       <ContextMenuItem>Exit</ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div role="separator">`; `ref` points to it
 */
export const ContextMenuSeparator = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Separator ref={ref} className={cn(styles.menuSeparator, className)} {...props} />
));

ContextMenuSeparator.displayName = 'ContextMenuSeparator';

/**
 * `ContextMenuArrow` is an arrow of the panel. Place it inside the content.
 *
 * ## Features
 * - Follows the side of the content
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuItem onSelect={save}>Save</ContextMenuItem>
 *       <ContextMenuArrow />
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `width`, `height` - Size in px (`number`)
 * - `className` - Extra class
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const ContextMenuArrow = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.Arrow>,
  ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Arrow ref={ref} className={cn(styles.menuArrow, className)} {...props} />
));

ContextMenuArrow.displayName = 'ContextMenuArrow';

/**
 * `ContextMenuItemIndicator` renders its children only while the parent item is checked.
 *
 * ## Features
 * - Checkbox and radio items already include it
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuCheckboxItem checked={pinned} showIndicator={false}>
 *         <ContextMenuItemIndicator>*</ContextMenuItemIndicator>
 *         Pinned
 *       </ContextMenuCheckboxItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `forceMount` - Keep it mounted (`true`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<span>` while checked, otherwise nothing
 */
export const ContextMenuItemIndicator = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.ItemIndicator>,
  ComponentPropsWithoutRef<typeof ContextMenuPrimitive.ItemIndicator>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.ItemIndicator
    ref={ref}
    className={cn(styles.menuItemIndicator, className)}
    {...props}
  />
));

ContextMenuItemIndicator.displayName = 'ContextMenuItemIndicator';

/**
 * Props of {@link ContextMenuCheckboxItem}.
 *
 * ### Props
 * - `indicator` - Custom mark (`ReactNode`)
 * - `showIndicator` - Shows the mark (`boolean`, defaults to `true`)
 * - Radix `CheckboxItem` props such as `checked` and `onCheckedChange`
 */
export type ContextMenuCheckboxItemProps = ComponentPropsWithoutRef<typeof ContextMenuPrimitive.CheckboxItem> & {
  /**
   * Mark shown while checked. Replaces the default icon.
   */
  indicator?: ReactNode;
  /**
   * Renders the mark.
   * @default true
   */
  showIndicator?: boolean;
};

/**
 * `ContextMenuCheckboxItem` is an item that toggles an option.
 *
 * ## Features
 * - Built-in check mark that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
 *         Pinned
 *       </ContextMenuCheckboxItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `checked` - `boolean | 'indeterminate'`
 * - `onCheckedChange` - Called with the new state
 * - `indicator`, `showIndicator` - Mark settings
 * - `onSelect`, `disabled` - Same as in the item
 *
 * ### Returns
 * - A `<div role="menuitemcheckbox">`; `ref` points to it
 */
export const ContextMenuCheckboxItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.CheckboxItem>,
  ContextMenuCheckboxItemProps
>(({ className, children, indicator, showIndicator = true, ...props }, ref) => (
  <ContextMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(styles.menuCheckboxItem, styles.menuInset, className)}
    {...props}
  >
    {showIndicator && (
      <span className={styles.menuItemIndicatorSlot}>
        <ContextMenuItemIndicator>{indicator ?? <CheckIcon />}</ContextMenuItemIndicator>
      </span>
    )}
    {children}
  </ContextMenuPrimitive.CheckboxItem>
));

ContextMenuCheckboxItem.displayName = 'ContextMenuCheckboxItem';

/**
 * Props of {@link ContextMenuRadioItem}.
 *
 * ### Props
 * - `indicator` - Custom mark (`ReactNode`)
 * - `showIndicator` - Shows the mark (`boolean`, defaults to `true`)
 * - Radix `RadioItem` props such as `value`
 */
export type ContextMenuRadioItemProps = ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem> & {
  /**
   * Mark shown while checked. Replaces the default icon.
   */
  indicator?: ReactNode;
  /**
   * Renders the mark.
   * @default true
   */
  showIndicator?: boolean;
};

/**
 * `ContextMenuRadioItem` is one option of a radio group.
 *
 * ## Features
 * - Built-in dot mark that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuRadioGroup value={theme} onValueChange={setTheme}>
 *         <ContextMenuRadioItem value='light'>Light</ContextMenuRadioItem>
 *         <ContextMenuRadioItem value='dark'>Dark</ContextMenuRadioItem>
 *       </ContextMenuRadioGroup>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `value` - Value of the option (`string`, required)
 * - `indicator`, `showIndicator` - Mark settings
 * - `onSelect`, `disabled` - Same as in the item
 *
 * ### Returns
 * - A `<div role="menuitemradio">`; `ref` points to it
 */
export const ContextMenuRadioItem = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.RadioItem>,
  ContextMenuRadioItemProps
>(({ className, children, indicator, showIndicator = true, ...props }, ref) => (
  <ContextMenuPrimitive.RadioItem
    ref={ref}
    className={cn(styles.menuRadioItem, styles.menuInset, className)}
    {...props}
  >
    {showIndicator && (
      <span className={styles.menuItemIndicatorSlot}>
        <ContextMenuItemIndicator>{indicator ?? <DotIcon />}</ContextMenuItemIndicator>
      </span>
    )}
    {children}
  </ContextMenuPrimitive.RadioItem>
));

ContextMenuRadioItem.displayName = 'ContextMenuRadioItem';

/**
 * Props of {@link ContextMenuSubTrigger}.
 *
 * ### Props
 * - `inset` - Aligns with checkbox and radio items (`boolean`)
 * - `chevron` - Custom icon (`ReactNode`)
 * - `showChevron` - Shows the icon (`boolean`)
 * - Radix `SubTrigger` props
 */
export type ContextMenuSubTriggerProps = ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubTrigger> & {
  /**
   * Aligns the text with checkbox and radio items.
   * @default false
   */
  inset?: boolean;
  /**
   * Custom icon instead of the chevron.
   */
  chevron?: ReactNode;
  /**
   * Shows the icon at the end.
   * @default true
   */
  showChevron?: boolean;
};

/**
 * `ContextMenuSubTrigger` is the item that opens a submenu.
 *
 * ## Features
 * - Built-in chevron that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuSub>
 *         <ContextMenuSubTrigger>Share</ContextMenuSubTrigger>
 *         <ContextMenuPortal>
 *           <ContextMenuSubContent>
 *             <ContextMenuItem>Copy link</ContextMenuItem>
 *           </ContextMenuSubContent>
 *         </ContextMenuPortal>
 *       </ContextMenuSub>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - `inset` - Aligns with checkbox and radio items (`boolean`)
 * - `chevron` - Custom icon (`ReactNode`)
 * - `showChevron` - Shows the icon (`boolean`, defaults to `true`)
 * - `asChild` - Use the child element; no chevron is added
 * - `disabled`, `textValue` - Same as in the item
 *
 * ### Returns
 * - A `<div role="menuitem">`; `ref` points to it
 */
export const ContextMenuSubTrigger = forwardRef<
  ComponentRef<typeof ContextMenuPrimitive.SubTrigger>,
  ContextMenuSubTriggerProps
>(({ className, inset, children, chevron, showChevron = true, asChild, ...props }, ref) => (
  <ContextMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(styles.menuSubTrigger, inset && styles.menuInset, className)}
    asChild={asChild}
    {...props}
  >
    {asChild
      ? children
      : (
        <>
          {children}
          {showChevron && (chevron ?? <ChevronRightIcon className={cn(styles.menuShortcut, styles.menuChevron)} />)}
        </>
      )}
  </ContextMenuPrimitive.SubTrigger>
));

ContextMenuSubTrigger.displayName = 'ContextMenuSubTrigger';

/**
 * `ContextMenuShortcut` shows a keyboard shortcut inside an item. It does not register a key handler.
 *
 * ## Features
 * - Muted text at the end of the item
 *
 * ## Examples
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger>Right click here</ContextMenuTrigger>
 *   <ContextMenuPortal>
 *     <ContextMenuContent>
 *       <ContextMenuItem>
 *         Save <ContextMenuShortcut>Ctrl+S</ContextMenuShortcut>
 *       </ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenuPortal>
 * </ContextMenu>
 * ```
 *
 * ### Props
 * - Native `<span>` attributes
 *
 * ### Returns
 * - A `<span>`
 */
export const ContextMenuShortcut = ({ className, ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn(styles.menuShortcut, className)} {...props} />
);

ContextMenuShortcut.displayName = 'ContextMenuShortcut';
