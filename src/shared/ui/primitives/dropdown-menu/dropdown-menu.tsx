import { DropdownMenu as DropdownMenuPrimitive } from 'radix-ui';
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type HTMLAttributes,
  type ReactNode
} from 'react';
import { cn } from '../../../lib/cn/cn';
import { CheckIcon, ChevronRightIcon, DotIcon } from '../_internal/common';
import styles from './dropdown-menu.module.scss';

/**
 * `DropdownMenu` shows a list of actions opened from a trigger. It is the root that holds the open state.
 *
 * ## Features
 * - Keyboard navigation, typeahead and focus management from Radix
 * - Submenus, checkbox and radio items
 * - Controlled or uncontrolled open state
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem onSelect={save}>Save</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `open` - Controlled open state (`boolean`)
 * - `defaultOpen` - Initial state when uncontrolled (`boolean`)
 * - `onOpenChange` - Called when the menu opens or closes (`(open: boolean) => void`)
 * - `modal` - Blocks interaction outside while open (`boolean`, defaults to `true`)
 * - `dir` - Reading direction (`'ltr' | 'rtl'`)
 *
 * ### Returns
 * - No DOM element of its own; renders the menu parts
 */
export const DropdownMenu = DropdownMenuPrimitive.Root;
/**
 * `DropdownMenuRoot` is an alias of `DropdownMenu`, the root that holds the open state.
 *
 * ## Features
 * - Keyboard navigation, typeahead and focus management from Radix
 * - Submenus, checkbox and radio items
 * - Controlled or uncontrolled open state
 *
 * ## Examples
 * ```tsx
 * <DropdownMenuRoot>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem onSelect={save}>Save</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenuRoot>
 * ```
 *
 * ### Props
 * - `open` - Controlled open state (`boolean`)
 * - `defaultOpen` - Initial state when uncontrolled (`boolean`)
 * - `onOpenChange` - Called when the menu opens or closes (`(open: boolean) => void`)
 * - `modal` - Blocks interaction outside while open (`boolean`, defaults to `true`)
 * - `dir` - Reading direction (`'ltr' | 'rtl'`)
 *
 * ### Returns
 * - No DOM element of its own; renders the menu parts
 */
export const DropdownMenuRoot = DropdownMenuPrimitive.Root;
/**
 * `DropdownMenuPortal` renders menu content outside the parent DOM tree, so it is not clipped by `overflow` or stacking contexts.
 *
 * ## Features
 * - Renders into `document.body` by default
 * - Accepts a custom container
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem onSelect={save}>Save</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `container` - Element to render into (`Element`, defaults to `document.body`)
 * - `forceMount` - Keeps content mounted for animation libraries (`true`)
 *
 * ### Returns
 * - Its children, portaled into the container
 */
export const DropdownMenuPortal = DropdownMenuPrimitive.Portal;
/**
 * `DropdownMenuGroup` groups related items.
 *
 * ## Features
 * - Exposes the items as one group to assistive technology
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuGroup>
 *         <DropdownMenuItem>Edit</DropdownMenuItem>
 *         <DropdownMenuItem>Duplicate</DropdownMenuItem>
 *       </DropdownMenuGroup>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `asChild` - Merge behavior into the child element (`boolean`)
 * - Native `<div>` attributes
 *
 * ### Returns
 * - A `<div role="group">`
 */
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;
/**
 * `DropdownMenuSub` holds the open state of a submenu. Put `DropdownMenuSubTrigger` and `DropdownMenuSubContent` inside.
 *
 * ## Features
 * - Controlled or uncontrolled
 * - Opens on hover and with the arrow keys
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuSub>
 *         <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
 *         <DropdownMenuPortal>
 *           <DropdownMenuSubContent>
 *             <DropdownMenuItem>Copy link</DropdownMenuItem>
 *           </DropdownMenuSubContent>
 *         </DropdownMenuPortal>
 *       </DropdownMenuSub>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Submenu state (`boolean`)
 * - `onOpenChange` - Called when the submenu opens or closes (`(open: boolean) => void`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const DropdownMenuSub = DropdownMenuPrimitive.Sub;
/**
 * `DropdownMenuRadioGroup` lets the user pick one of several `DropdownMenuRadioItem` options.
 *
 * ## Features
 * - Single selection shared by its radio items
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
 *         <DropdownMenuRadioItem value='light'>Light</DropdownMenuRadioItem>
 *         <DropdownMenuRadioItem value='dark'>Dark</DropdownMenuRadioItem>
 *       </DropdownMenuRadioGroup>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `value` - Selected value (`string`)
 * - `onValueChange` - Called with the new value (`(value: string) => void`)
 *
 * ### Returns
 * - A `<div role="group">`
 */
export const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

/**
 * `DropdownMenuTrigger` is the button that toggles the menu. Place it inside `DropdownMenu`.
 *
 * ## Features
 * - Sets `aria-expanded` and `aria-haspopup`
 * - Works with your own button through `asChild`
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem onSelect={save}>Save</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `asChild` - Use the child element as the trigger (`boolean`)
 * - `disabled` - Prevents opening (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<button>`, or the child with `asChild`; `ref` points to it
 */
export const DropdownMenuTrigger = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Trigger
    ref={ref}
    className={cn(styles.menuTrigger, className)}
    {...props}
  />
));

DropdownMenuTrigger.displayName = 'DropdownMenuTrigger';

/**
 * `DropdownMenuContent` is the floating panel with the items. Place it inside `DropdownMenuPortal`.
 *
 * ## Features
 * - Positions itself next to the trigger and avoids collisions
 * - Closes on Escape and on an outside click
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem onSelect={save}>Save</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `side` - Preferred side (`'top' | 'right' | 'bottom' | 'left'`, defaults to `'bottom'`)
 * - `align` - Alignment to the trigger (`'start' | 'center' | 'end'`, defaults to `'center'`)
 * - `sideOffset` - Distance from the trigger in pixels (`number`, defaults to `0`)
 * - `loop` - Wraps keyboard focus (`boolean`, defaults to `false`)
 * - `onCloseAutoFocus`, `onEscapeKeyDown`, `onPointerDownOutside` - Event handlers; call `preventDefault` to cancel the default
 *
 * ### Returns
 * - A `<div role="menu">`; `ref` points to it
 */
export const DropdownMenuContent = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Content>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Content
    ref={ref}
    className={cn(styles.surfaceFloating, styles.menuContent, className)}
    {...props}
  />
));

DropdownMenuContent.displayName = 'DropdownMenuContent';

/**
 * `DropdownMenuSubContent` is the panel of a submenu. Place it inside `DropdownMenuSub`.
 *
 * ## Features
 * - Positions itself beside its `DropdownMenuSubTrigger`
 * - Closes with the arrow key that points back
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuSub>
 *         <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
 *         <DropdownMenuPortal>
 *           <DropdownMenuSubContent>
 *             <DropdownMenuItem>Copy link</DropdownMenuItem>
 *           </DropdownMenuSubContent>
 *         </DropdownMenuPortal>
 *       </DropdownMenuSub>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `sideOffset` - Distance from the sub trigger in pixels (`number`, defaults to `4`)
 * - `loop` - Wraps keyboard focus (`boolean`, defaults to `false`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div role="menu">`; `ref` points to it
 */
export const DropdownMenuSubContent = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.SubContent>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.SubContent
    ref={ref}
    className={cn(styles.surfaceFloating, styles.menuSubContent, className)}
    sideOffset={sideOffset}
    {...props}
  />
));

DropdownMenuSubContent.displayName = 'DropdownMenuSubContent';

/**
 * Props of {@link DropdownMenuItem}.
 *
 * ### Props
 * - `inset` - Left padding that aligns with checkbox and radio items (`boolean`)
 * - `onSelect` - Called on activation
 * - `disabled` - Disables the item (`boolean`)
 * - `textValue` - Typeahead text (`string`)
 * - `asChild` - Use the child element (`boolean`)
 */
export type DropdownMenuItemProps = ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
  /**
   * Adds left padding that aligns the text with checkbox and radio items.
   * @default false
   */
  inset?: boolean;
};

/**
 * `DropdownMenuItem` is one action in the menu.
 *
 * ## Features
 * - Activates with a click, Enter or Space
 * - Closes the menu after selection
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem onSelect={save}>Save</DropdownMenuItem>
 *       <DropdownMenuItem inset disabled>
 *         Delete
 *       </DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `onSelect` - Called on activation; call `event.preventDefault()` to keep the menu open
 * - `disabled` - Disables the item (`boolean`)
 * - `inset` - Left padding that aligns with checkbox and radio items (`boolean`)
 * - `textValue` - Text used for typeahead (`string`)
 * - `asChild` - Use the child element, for example a link (`boolean`)
 *
 * ### Returns
 * - A `<div role="menuitem">`; `ref` points to it
 */
export const DropdownMenuItem = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Item>,
  DropdownMenuItemProps
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(styles.menuItem, inset && styles.menuInset, className)}
    {...props}
  />
));

DropdownMenuItem.displayName = 'DropdownMenuItem';

/**
 * Props of {@link DropdownMenuLabel}.
 *
 * ### Props
 * - `inset` - Left padding that aligns with checkbox and radio items (`boolean`)
 * - `asChild` - Use the child element (`boolean`)
 */
export type DropdownMenuLabelProps = ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
  /**
   * Adds left padding that aligns the text with checkbox and radio items.
   * @default false
   */
  inset?: boolean;
};

/**
 * `DropdownMenuLabel` is a heading for a section of the menu.
 *
 * ## Features
 * - Not focusable and not selectable
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuLabel>Account</DropdownMenuLabel>
 *       <DropdownMenuItem onSelect={save}>Save</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `inset` - Left padding that aligns with checkbox and radio items (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const DropdownMenuLabel = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Label>,
  DropdownMenuLabelProps
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn(styles.menuLabel, inset && styles.menuInset, className)}
    {...props}
  />
));

DropdownMenuLabel.displayName = 'DropdownMenuLabel';

/**
 * `DropdownMenuSeparator` is a line between sections of the menu.
 *
 * ## Features
 * - Skipped by keyboard navigation
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem onSelect={save}>Save</DropdownMenuItem>
 *       <DropdownMenuSeparator />
 *       <DropdownMenuItem>Sign out</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div role="separator">`; `ref` points to it
 */
export const DropdownMenuSeparator = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator ref={ref} className={cn(styles.menuSeparator, className)} {...props} />
));

DropdownMenuSeparator.displayName = 'DropdownMenuSeparator';

/**
 * `DropdownMenuArrow` is an arrow that points from the content to the trigger. Place it inside `DropdownMenuContent`.
 *
 * ## Features
 * - Follows the side of the content
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem onSelect={save}>Save</DropdownMenuItem>
 *       <DropdownMenuArrow />
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `width` - Width in pixels (`number`, defaults to `10`)
 * - `height` - Height in pixels (`number`, defaults to `5`)
 * - `className` - Extra class
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const DropdownMenuArrow = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.Arrow>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Arrow ref={ref} className={cn(styles.menuArrow, className)} {...props} />
));

DropdownMenuArrow.displayName = 'DropdownMenuArrow';

/**
 * `DropdownMenuItemIndicator` renders its children only while the parent checkbox or radio item is checked. `DropdownMenuCheckboxItem` and `DropdownMenuRadioItem` already include it.
 *
 * ## Features
 * - Use it for a custom mark when `showIndicator={false}`
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuCheckboxItem checked={pinned} showIndicator={false}>
 *         <DropdownMenuItemIndicator>*</DropdownMenuItemIndicator>
 *         Pinned
 *       </DropdownMenuCheckboxItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `forceMount` - Keeps it mounted for animation libraries (`true`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<span>` while checked, otherwise nothing
 */
export const DropdownMenuItemIndicator = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.ItemIndicator>,
  ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.ItemIndicator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.ItemIndicator
    ref={ref}
    className={cn(styles.menuItemIndicator, className)}
    {...props}
  />
));

DropdownMenuItemIndicator.displayName = 'DropdownMenuItemIndicator';

/**
 * Props of {@link DropdownMenuCheckboxItem}.
 *
 * ### Props
 * - `checked` - `boolean | 'indeterminate'`
 * - `onCheckedChange` - Called with the new state
 * - `indicator` - Custom mark (`ReactNode`)
 * - `showIndicator` - Shows the mark (`boolean`, defaults to `true`)
 * - `onSelect`, `disabled`, `textValue` - Same as in `DropdownMenuItemProps`
 */
export type DropdownMenuCheckboxItemProps = ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem> & {
  /**
   * Mark shown while the item is checked. Replaces the default icon.
   */
  indicator?: ReactNode;
  /**
   * Renders the indicator slot.
   * @default true
   */
  showIndicator?: boolean;
};

/**
 * `DropdownMenuCheckboxItem` is an item that toggles an option.
 *
 * ## Features
 * - Controlled `checked` state, including `indeterminate`
 * - Built-in check mark that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
 *         Pinned
 *       </DropdownMenuCheckboxItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `checked` - Current state (`boolean | 'indeterminate'`)
 * - `onCheckedChange` - Called with the new state (`(checked: boolean) => void`)
 * - `indicator` - Custom mark (`ReactNode`)
 * - `showIndicator` - Shows the mark (`boolean`, defaults to `true`)
 * - `onSelect`, `disabled` - Same as in `DropdownMenuItem`
 *
 * ### Returns
 * - A `<div role="menuitemcheckbox">`; `ref` points to it
 */
export const DropdownMenuCheckboxItem = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  DropdownMenuCheckboxItemProps
>(({ className, children, indicator, showIndicator = true, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(styles.menuCheckboxItem, styles.menuInset, className)}
    {...props}
  >
    {showIndicator && (
      <span className={styles.menuItemIndicatorSlot}>
        <DropdownMenuItemIndicator>{indicator ?? <CheckIcon />}</DropdownMenuItemIndicator>
      </span>
    )}
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
));

DropdownMenuCheckboxItem.displayName = 'DropdownMenuCheckboxItem';

/**
 * Props of {@link DropdownMenuRadioItem}.
 *
 * ### Props
 * - `value` - Value of the option (`string`, required)
 * - `indicator` - Custom mark (`ReactNode`)
 * - `showIndicator` - Shows the mark (`boolean`, defaults to `true`)
 * - `onSelect`, `disabled`, `textValue` - Same as in `DropdownMenuItemProps`
 */
export type DropdownMenuRadioItemProps = ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem> & {
  /**
   * Mark shown while the item is checked. Replaces the default icon.
   */
  indicator?: ReactNode;
  /**
   * Renders the indicator slot.
   * @default true
   */
  showIndicator?: boolean;
};

/**
 * `DropdownMenuRadioItem` is one option of a `DropdownMenuRadioGroup`.
 *
 * ## Features
 * - Built-in dot mark that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
 *         <DropdownMenuRadioItem value='light'>Light</DropdownMenuRadioItem>
 *         <DropdownMenuRadioItem value='dark'>Dark</DropdownMenuRadioItem>
 *       </DropdownMenuRadioGroup>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `value` - Value of the option (`string`, required)
 * - `indicator` - Custom mark (`ReactNode`)
 * - `showIndicator` - Shows the mark (`boolean`, defaults to `true`)
 * - `onSelect`, `disabled` - Same as in `DropdownMenuItem`
 *
 * ### Returns
 * - A `<div role="menuitemradio">`; `ref` points to it
 */
export const DropdownMenuRadioItem = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.RadioItem>,
  DropdownMenuRadioItemProps
>(({ className, children, indicator, showIndicator = true, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(styles.menuRadioItem, styles.menuInset, className)}
    {...props}
  >
    {showIndicator && (
      <span className={styles.menuItemIndicatorSlot}>
        <DropdownMenuItemIndicator>{indicator ?? <DotIcon />}</DropdownMenuItemIndicator>
      </span>
    )}
    {children}
  </DropdownMenuPrimitive.RadioItem>
));

DropdownMenuRadioItem.displayName = 'DropdownMenuRadioItem';

/**
 * Props of {@link DropdownMenuSubTrigger}.
 *
 * ### Props
 * - `inset` - Left padding that aligns with checkbox and radio items (`boolean`)
 * - `chevron` - Custom icon (`ReactNode`)
 * - `showChevron` - Shows the icon (`boolean`, defaults to `true`)
 * - `disabled`, `textValue`, `asChild` - Same as in `DropdownMenuItemProps`
 */
export type DropdownMenuSubTriggerProps = ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
  /**
   * Adds left padding that aligns the text with checkbox and radio items.
   * @default false
   */
  inset?: boolean;
  /**
   * Icon at the end of the item. Replaces the default chevron.
   */
  chevron?: ReactNode;
  /**
   * Shows the icon at the end of the item.
   * @default true
   */
  showChevron?: boolean;
};

/**
 * `DropdownMenuSubTrigger` is the item that opens a submenu. Place it inside `DropdownMenuSub`.
 *
 * ## Features
 * - Built-in chevron that can be replaced or hidden
 * - Opens on hover, Enter or the arrow key
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuSub>
 *         <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
 *         <DropdownMenuPortal>
 *           <DropdownMenuSubContent>
 *             <DropdownMenuItem>Copy link</DropdownMenuItem>
 *           </DropdownMenuSubContent>
 *         </DropdownMenuPortal>
 *       </DropdownMenuSub>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - `inset` - Left padding that aligns with checkbox and radio items (`boolean`)
 * - `chevron` - Custom icon (`ReactNode`)
 * - `showChevron` - Shows the icon (`boolean`, defaults to `true`)
 * - `asChild` - Use the child element; the chevron is not added (`boolean`)
 * - `disabled`, `textValue` - Same as in `DropdownMenuItem`
 *
 * ### Returns
 * - A `<div role="menuitem">`; `ref` points to it
 */
export const DropdownMenuSubTrigger = forwardRef<
  ComponentRef<typeof DropdownMenuPrimitive.SubTrigger>,
  DropdownMenuSubTriggerProps
>(({ className, inset, children, chevron, showChevron = true, asChild, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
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
  </DropdownMenuPrimitive.SubTrigger>
));

DropdownMenuSubTrigger.displayName = 'DropdownMenuSubTrigger';

/**
 * `DropdownMenuShortcut` shows a keyboard shortcut inside an item. It is visual only and does not register a key handler.
 *
 * ## Features
 * - Muted text aligned to the end of the item
 *
 * ## Examples
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild>
 *     <Button>Actions</Button>
 *   </DropdownMenuTrigger>
 *   <DropdownMenuPortal>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem>
 *         Save <DropdownMenuShortcut>Ctrl+S</DropdownMenuShortcut>
 *       </DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenuPortal>
 * </DropdownMenu>
 * ```
 *
 * ### Props
 * - Native `<span>` attributes
 *
 * ### Returns
 * - A `<span>`
 */
export const DropdownMenuShortcut = ({ className, ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn(styles.menuShortcut, className)} {...props} />
);

DropdownMenuShortcut.displayName = 'DropdownMenuShortcut';
