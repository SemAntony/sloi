import { Menubar as MenubarPrimitive } from 'radix-ui';
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type HTMLAttributes,
  type ReactNode
} from 'react';
import { cn } from '../../../lib/cn/cn';
import { CheckIcon, ChevronRightIcon, DotIcon } from '../_internal/common';
import styles from './menubar.module.scss';

/**
 * `Menubar` is a horizontal bar of menus, like in desktop apps.
 *
 * ## Features
 * - Arrow keys move between menus
 * - Submenus, checkbox and radio items
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarItem onSelect={save}>Save</MenubarItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue` - Value of the open menu (`string`)
 * - `onValueChange` - Called when another menu opens or all close
 * - `loop` - Wraps focus between triggers (`boolean`, defaults to `true`)
 * - `dir` - Reading direction (`'ltr' | 'rtl'`)
 *
 * ### Returns
 * - A `<div role="menubar">`; `ref` points to it
 */
export const Menubar = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Root>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Root ref={ref} className={cn(styles.menubarRoot, className)} {...props} />
));

Menubar.displayName = 'Menubar';

/**
 * `MenubarRoot` is an alias of `Menubar`.
 *
 * ## Features
 * - Arrow keys move between menus
 * - Submenus, checkbox and radio items
 *
 * ## Examples
 * ```tsx
 * <MenubarRoot>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarItem onSelect={save}>Save</MenubarItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </MenubarRoot>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue` - Value of the open menu (`string`)
 * - `onValueChange` - Called when another menu opens or all close
 * - `loop` - Wraps focus between triggers (`boolean`, defaults to `true`)
 * - `dir` - Reading direction (`'ltr' | 'rtl'`)
 *
 * ### Returns
 * - A `<div role="menubar">`; `ref` points to it
 */
export const MenubarRoot = Menubar;
/**
 * `MenubarMenu` is one menu of the bar: a trigger with its content.
 *
 * ## Features
 * - Place it directly inside `Menubar`
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarItem onSelect={save}>Save</MenubarItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 *
 * ### Props
 * - `value` - Id of the menu for controlled mode (`string`)
 *
 * ### Returns
 * - No DOM element of its own
 */
export const MenubarMenu: typeof MenubarPrimitive.Menu = MenubarPrimitive.Menu;
/**
 * `MenubarPortal` renders menu content outside the parent DOM tree.
 *
 * ## Features
 * - Avoids clipping by `overflow`
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarItem onSelect={save}>Save</MenubarItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 *
 * ### Props
 * - `container` - Target element (defaults to `document.body`)
 * - `forceMount` - Keep it mounted (`true`)
 *
 * ### Returns
 * - Its children, portaled
 */
export const MenubarPortal = MenubarPrimitive.Portal;
/**
 * `MenubarGroup` groups related items.
 *
 * ## Features
 * - One group for assistive technology
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarGroup>
 *           <MenubarItem>Cut</MenubarItem>
 *           <MenubarItem>Copy</MenubarItem>
 *         </MenubarGroup>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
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
export const MenubarGroup = MenubarPrimitive.Group;
/**
 * `MenubarSub` holds the open state of a submenu.
 *
 * ## Features
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarSub>
 *           <MenubarSubTrigger>Share</MenubarSubTrigger>
 *           <MenubarPortal>
 *             <MenubarSubContent>
 *               <MenubarItem>Copy link</MenubarItem>
 *             </MenubarSubContent>
 *           </MenubarPortal>
 *         </MenubarSub>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 *
 * ### Props
 * - `open`, `defaultOpen` - Submenu state (`boolean`)
 * - `onOpenChange` - Called when it changes
 *
 * ### Returns
 * - No DOM element of its own
 */
export const MenubarSub = MenubarPrimitive.Sub;
/**
 * `MenubarRadioGroup` lets the user pick one of several radio items.
 *
 * ## Features
 * - Single selection
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarRadioGroup value={theme} onValueChange={setTheme}>
 *           <MenubarRadioItem value='light'>Light</MenubarRadioItem>
 *           <MenubarRadioItem value='dark'>Dark</MenubarRadioItem>
 *         </MenubarRadioGroup>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 *
 * ### Props
 * - `value` - Selected value (`string`)
 * - `onValueChange` - Called with the new value
 *
 * ### Returns
 * - A `<div role="group">`
 */
export const MenubarRadioGroup = MenubarPrimitive.RadioGroup;

/**
 * `MenubarTrigger` is the button in the bar that opens its menu.
 *
 * ## Features
 * - Part of the bar keyboard navigation
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarItem onSelect={save}>Save</MenubarItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 *
 * ### Props
 * - `disabled` - Disables the menu (`boolean`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<button role="menuitem">`; `ref` points to it
 */
export const MenubarTrigger = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Trigger
    ref={ref}
    className={cn(styles.menubarTrigger, className)}
    {...props}
  />
));

MenubarTrigger.displayName = 'MenubarTrigger';

/**
 * `MenubarContent` is the panel with the menu items. Place it inside the portal.
 *
 * ## Features
 * - Avoids collisions with the viewport
 * - Closes on Escape and outside clicks
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarItem onSelect={save}>Save</MenubarItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 *
 * ### Props
 * - `side` - Preferred side (defaults to `'bottom'`)
 * - `align` - `'start'` (default), `'center'` or `'end'`
 * - `sideOffset` - Distance from the trigger in px (`number`, defaults to `6`)
 * - `loop` - Wraps keyboard focus (`boolean`)
 *
 * ### Returns
 * - A `<div role="menu">`; `ref` points to it
 */
export const MenubarContent = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Content>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.Content>
>(({ className, align = 'start', sideOffset = 6, ...props }, ref) => (
  <MenubarPrimitive.Content
    ref={ref}
    align={align}
    sideOffset={sideOffset}
    className={cn(styles.surfaceFloating, styles.menuContent, className)}
    {...props}
  />
));

MenubarContent.displayName = 'MenubarContent';

/**
 * `MenubarSubContent` is the panel of a submenu.
 *
 * ## Features
 * - Closes with the arrow key that points back
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarSub>
 *           <MenubarSubTrigger>Share</MenubarSubTrigger>
 *           <MenubarPortal>
 *             <MenubarSubContent>
 *               <MenubarItem>Copy link</MenubarItem>
 *             </MenubarSubContent>
 *           </MenubarPortal>
 *         </MenubarSub>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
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
export const MenubarSubContent = forwardRef<
  ComponentRef<typeof MenubarPrimitive.SubContent>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.SubContent>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <MenubarPrimitive.SubContent
    ref={ref}
    sideOffset={sideOffset}
    className={cn(styles.surfaceFloating, styles.menuSubContent, className)}
    {...props}
  />
));

MenubarSubContent.displayName = 'MenubarSubContent';

/**
 * Props of {@link MenubarItem}.
 *
 * ### Props
 * - `inset` - Aligns with checkbox and radio items (`boolean`)
 * - Radix `Item` props such as `onSelect` and `disabled`
 */
export type MenubarItemProps = ComponentPropsWithoutRef<typeof MenubarPrimitive.Item> & {
  /**
   * Aligns the text with checkbox and radio items.
   * @default false
   */
  inset?: boolean;
};

/**
 * `MenubarItem` is one action of the menu.
 *
 * ## Features
 * - Activates with a click, Enter or Space
 * - Closes the menu after selection
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarItem onSelect={save}>Save</MenubarItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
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
export const MenubarItem = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Item>,
  MenubarItemProps
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Item
    ref={ref}
    className={cn(styles.menuItem, inset && styles.menuInset, className)}
    {...props}
  />
));

MenubarItem.displayName = 'MenubarItem';

/**
 * Props of {@link MenubarLabel}.
 *
 * ### Props
 * - `inset` - Aligns with checkbox and radio items (`boolean`)
 * - Radix `Label` props
 */
export type MenubarLabelProps = ComponentPropsWithoutRef<typeof MenubarPrimitive.Label> & {
  /**
   * Aligns the text with checkbox and radio items.
   * @default false
   */
  inset?: boolean;
};

/**
 * `MenubarLabel` is a heading of a menu section.
 *
 * ## Features
 * - Not focusable
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarLabel>Account</MenubarLabel>
 *         <MenubarItem onSelect={save}>Save</MenubarItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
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
export const MenubarLabel = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Label>,
  MenubarLabelProps
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Label
    ref={ref}
    className={cn(styles.menuLabel, inset && styles.menuInset, className)}
    {...props}
  />
));

MenubarLabel.displayName = 'MenubarLabel';

/**
 * `MenubarSeparator` is a line between sections.
 *
 * ## Features
 * - Skipped by the keyboard
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarItem onSelect={save}>Save</MenubarItem>
 *         <MenubarSeparator />
 *         <MenubarItem>Exit</MenubarItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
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
export const MenubarSeparator = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Separator ref={ref} className={cn(styles.menuSeparator, className)} {...props} />
));

MenubarSeparator.displayName = 'MenubarSeparator';

/**
 * `MenubarArrow` is an arrow of the panel. Place it inside the content.
 *
 * ## Features
 * - Follows the side of the content
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarItem onSelect={save}>Save</MenubarItem>
 *         <MenubarArrow />
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 *
 * ### Props
 * - `width`, `height` - Size in px (`number`)
 * - `className` - Extra class
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const MenubarArrow = forwardRef<
  ComponentRef<typeof MenubarPrimitive.Arrow>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Arrow ref={ref} className={cn(styles.menuArrow, className)} {...props} />
));

MenubarArrow.displayName = 'MenubarArrow';

/**
 * `MenubarItemIndicator` renders its children only while the parent item is checked.
 *
 * ## Features
 * - Checkbox and radio items already include it
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarCheckboxItem checked={pinned} showIndicator={false}>
 *           <MenubarItemIndicator>*</MenubarItemIndicator>
 *           Pinned
 *         </MenubarCheckboxItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 *
 * ### Props
 * - `forceMount` - Keep it mounted (`true`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<span>` while checked, otherwise nothing
 */
export const MenubarItemIndicator = forwardRef<
  ComponentRef<typeof MenubarPrimitive.ItemIndicator>,
  ComponentPropsWithoutRef<typeof MenubarPrimitive.ItemIndicator>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.ItemIndicator
    ref={ref}
    className={cn(styles.menuItemIndicator, className)}
    {...props}
  />
));

MenubarItemIndicator.displayName = 'MenubarItemIndicator';

/**
 * Props of {@link MenubarCheckboxItem}.
 *
 * ### Props
 * - `indicator` - Custom mark (`ReactNode`)
 * - `showIndicator` - Shows the mark (`boolean`, defaults to `true`)
 * - Radix `CheckboxItem` props such as `checked` and `onCheckedChange`
 */
export type MenubarCheckboxItemProps = ComponentPropsWithoutRef<typeof MenubarPrimitive.CheckboxItem> & {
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
 * `MenubarCheckboxItem` is an item that toggles an option.
 *
 * ## Features
 * - Built-in check mark that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarCheckboxItem checked={pinned} onCheckedChange={setPinned}>
 *           Pinned
 *         </MenubarCheckboxItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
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
export const MenubarCheckboxItem = forwardRef<
  ComponentRef<typeof MenubarPrimitive.CheckboxItem>,
  MenubarCheckboxItemProps
>(({ className, children, indicator, showIndicator = true, ...props }, ref) => (
  <MenubarPrimitive.CheckboxItem
    ref={ref}
    className={cn(styles.menuCheckboxItem, styles.menuInset, className)}
    {...props}
  >
    {showIndicator && (
      <span className={styles.menuItemIndicatorSlot}>
        <MenubarItemIndicator>{indicator ?? <CheckIcon />}</MenubarItemIndicator>
      </span>
    )}
    {children}
  </MenubarPrimitive.CheckboxItem>
));

MenubarCheckboxItem.displayName = 'MenubarCheckboxItem';

/**
 * Props of {@link MenubarRadioItem}.
 *
 * ### Props
 * - `indicator` - Custom mark (`ReactNode`)
 * - `showIndicator` - Shows the mark (`boolean`, defaults to `true`)
 * - Radix `RadioItem` props such as `value`
 */
export type MenubarRadioItemProps = ComponentPropsWithoutRef<typeof MenubarPrimitive.RadioItem> & {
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
 * `MenubarRadioItem` is one option of a radio group.
 *
 * ## Features
 * - Built-in dot mark that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarRadioGroup value={theme} onValueChange={setTheme}>
 *           <MenubarRadioItem value='light'>Light</MenubarRadioItem>
 *           <MenubarRadioItem value='dark'>Dark</MenubarRadioItem>
 *         </MenubarRadioGroup>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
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
export const MenubarRadioItem = forwardRef<
  ComponentRef<typeof MenubarPrimitive.RadioItem>,
  MenubarRadioItemProps
>(({ className, children, indicator, showIndicator = true, ...props }, ref) => (
  <MenubarPrimitive.RadioItem
    ref={ref}
    className={cn(styles.menuRadioItem, styles.menuInset, className)}
    {...props}
  >
    {showIndicator && (
      <span className={styles.menuItemIndicatorSlot}>
        <MenubarItemIndicator>{indicator ?? <DotIcon />}</MenubarItemIndicator>
      </span>
    )}
    {children}
  </MenubarPrimitive.RadioItem>
));

MenubarRadioItem.displayName = 'MenubarRadioItem';

/**
 * Props of {@link MenubarSubTrigger}.
 *
 * ### Props
 * - `inset` - Aligns with checkbox and radio items (`boolean`)
 * - `chevron` - Custom icon (`ReactNode`)
 * - `showChevron` - Shows the icon (`boolean`)
 * - Radix `SubTrigger` props
 */
export type MenubarSubTriggerProps = ComponentPropsWithoutRef<typeof MenubarPrimitive.SubTrigger> & {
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
 * `MenubarSubTrigger` is the item that opens a submenu.
 *
 * ## Features
 * - Built-in chevron that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarSub>
 *           <MenubarSubTrigger>Share</MenubarSubTrigger>
 *           <MenubarPortal>
 *             <MenubarSubContent>
 *               <MenubarItem>Copy link</MenubarItem>
 *             </MenubarSubContent>
 *           </MenubarPortal>
 *         </MenubarSub>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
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
export const MenubarSubTrigger = forwardRef<
  ComponentRef<typeof MenubarPrimitive.SubTrigger>,
  MenubarSubTriggerProps
>(({ className, inset, children, chevron, showChevron = true, asChild, ...props }, ref) => (
  <MenubarPrimitive.SubTrigger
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
  </MenubarPrimitive.SubTrigger>
));

MenubarSubTrigger.displayName = 'MenubarSubTrigger';

/**
 * `MenubarShortcut` shows a keyboard shortcut inside an item. It does not register a key handler.
 *
 * ## Features
 * - Muted text at the end of the item
 *
 * ## Examples
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarPortal>
 *       <MenubarContent>
 *         <MenubarItem>
 *           Save <MenubarShortcut>Ctrl+S</MenubarShortcut>
 *         </MenubarItem>
 *       </MenubarContent>
 *     </MenubarPortal>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 *
 * ### Props
 * - Native `<span>` attributes
 *
 * ### Returns
 * - A `<span>`
 */
export const MenubarShortcut = ({ className, ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn(styles.menuShortcut, className)} {...props} />
);

MenubarShortcut.displayName = 'MenubarShortcut';
