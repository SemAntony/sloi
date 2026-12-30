import { Select as SelectPrimitive } from 'radix-ui';
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ReactNode
} from 'react';
import { useSelectController } from '@sloi/headless-core';
import { cn } from '../../../lib/cn/cn';
import { useFieldControl } from '../../../lib/field/field-context';
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from '../_internal/common';
import styles from './select.module.scss';

/**
 * Props of {@link Select}.
 *
 * ### Props
 * - `value`, `defaultValue` - Selected value (`string`)
 * - `onValueChange` - Called with the new value
 * - `open`, `defaultOpen`, `onOpenChange` - Open state
 * - `name`, `required`, `disabled` - Form settings
 */
export type SelectProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Root>;

/**
 * `Select` picks one value from a dropdown list. It is the root that holds the state.
 *
 * ## Features
 * - Keyboard navigation and typeahead
 * - Controlled or uncontrolled
 * - Works in native forms through `name`
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue` - Selected value (`string`)
 * - `onValueChange` - Called with the new value (`(value: string) => void`)
 * - `open`, `defaultOpen`, `onOpenChange` - Open state
 * - `name`, `required`, `disabled` - Form settings
 *
 * ### Returns
 * - No DOM element of its own
 */
export const Select = ({
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen,
  onOpenChange,
  ...props
}: SelectProps) => {
  const controller = useSelectController({
    value,
    defaultValue,
    onValueChange,
    open,
    defaultOpen,
    onOpenChange
  });

  return (
    <SelectPrimitive.Root
      // Radix always gets a value (an empty string means the placeholder), so it does not switch
      // from uncontrolled to controlled after the first selection.
      value={controller.value ?? ''}
      onValueChange={controller.onValueChange}
      open={controller.open}
      onOpenChange={controller.onOpenChange}
      {...props}
    />
  );
};

Select.displayName = 'Select';
/**
 * `SelectRoot` is an alias of `Select`.
 *
 * ## Features
 * - Keyboard navigation and typeahead
 * - Controlled or uncontrolled
 * - Works in native forms through `name`
 *
 * ## Examples
 * ```tsx
 * <SelectRoot value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </SelectRoot>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue` - Selected value (`string`)
 * - `onValueChange` - Called with the new value (`(value: string) => void`)
 * - `open`, `defaultOpen`, `onOpenChange` - Open state
 * - `name`, `required`, `disabled` - Form settings
 *
 * ### Returns
 * - No DOM element of its own
 */
export const SelectRoot = Select;
/**
 * `SelectGroup` groups related options.
 *
 * ## Features
 * - Name the group with `SelectLabel`
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectGroup>
 *           <SelectLabel>Team</SelectLabel>
 *           <SelectItem value='admin'>Admin</SelectItem>
 *         </SelectGroup>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - Native attributes of the element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div role="group">`
 */
export const SelectGroup = SelectPrimitive.Group;
/**
 * `SelectPortal` renders the list outside the parent DOM tree.
 *
 * ## Features
 * - Avoids clipping by `overflow`
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - `container` - Target element (defaults to `document.body`)
 *
 * ### Returns
 * - Its children, portaled
 */
export const SelectPortal = SelectPrimitive.Portal;
/**
 * `SelectValue` shows the selected option inside the trigger.
 *
 * ## Features
 * - Shows `placeholder` without a value
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - `placeholder` - Content without a value (`ReactNode`)
 *
 * ### Returns
 * - A `<span>`
 */
export const SelectValue = SelectPrimitive.Value;

/**
 * Props of {@link SelectTrigger}.
 *
 * ### Props
 * - `showChevron` - Shows the chevron (`boolean`)
 * - `chevron` - Custom icon (`ReactNode`)
 * - `fullWidth` - Full width (`boolean`)
 * - Radix `Select.Trigger` props
 */
type SelectTriggerProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
  /**
   * Shows the chevron.
   * @default true
   */
  showChevron?: boolean;
  /**
   * Custom icon instead of the chevron.
   */
  chevron?: ReactNode;
  /**
   * Stretches the trigger to the container width, like `Input`.
   * @default false
   */
  fullWidth?: boolean;
};

/**
 * `SelectTrigger` is the button that opens the list.
 *
 * ## Features
 * - Takes id, invalid, required and disabled state from a surrounding `Field`
 * - Built-in chevron, full width option
 *
 * ## Examples
 * ```tsx
 * <Field label='Role'>
 *   <Select>
 *     <SelectTrigger fullWidth>
 *       <SelectValue placeholder='Pick a role' />
 *     </SelectTrigger>
 *   </Select>
 * </Field>
 * ```
 *
 * ### Props
 * - `showChevron`, `chevron` - Icon settings
 * - `fullWidth` - Full width (`boolean`, defaults to `false`)
 * - `asChild` - Use the child element; no chevron is added
 * - `disabled` - Disables the trigger
 *
 * ### Returns
 * - A `<button role="combobox">`; `ref` points to it
 */
export const SelectTrigger = forwardRef<
  ComponentRef<typeof SelectPrimitive.Trigger>,
  SelectTriggerProps
>(({ className, children, showChevron = true, chevron, asChild, fullWidth = false, ...props }, ref) => {
  const field = useFieldControl({
    id: props.id,
    describedBy: props['aria-describedby'],
    disabled: props.disabled
  });

  return (
    <SelectPrimitive.Trigger
      ref={ref}
      asChild={asChild}
      className={cn(styles.selectTrigger, fullWidth && styles.fullWidth, className)}
      aria-invalid={field.invalid || undefined}
      {...props}
      {...field.attributes}
    >
      {asChild
        ? children
        : (
          <>
            {children}
            {showChevron && <SelectIcon>{chevron ?? <ChevronDownIcon />}</SelectIcon>}
          </>
        )}
    </SelectPrimitive.Trigger>
  );
});

SelectTrigger.displayName = 'SelectTrigger';

/**
 * `SelectIcon` wraps the icon of the trigger. `SelectTrigger` already includes it.
 *
 * ## Features
 * - Hidden from assistive technology
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue />
 *     <SelectIcon>v</SelectIcon>
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - Native attributes of the element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const SelectIcon = forwardRef<
  ComponentRef<typeof SelectPrimitive.Icon>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Icon>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Icon ref={ref} className={cn(styles.selectIcon, className)} {...props}>
    {children}
  </SelectPrimitive.Icon>
));

SelectIcon.displayName = 'SelectIcon';

/**
 * `SelectContent` is the panel with the options. Place it inside `SelectPortal`.
 *
 * ## Features
 * - Positioned next to the trigger by default
 * - Closes on Escape and outside clicks
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - `position` - `'popper'` (default) or `'item-aligned'`
 * - `side`, `align`, `sideOffset` - Placement in `popper` mode
 * - `onCloseAutoFocus`, `onEscapeKeyDown`, `onPointerDownOutside` - Event handlers
 *
 * ### Returns
 * - A `<div role="listbox">`; `ref` points to it
 */
export const SelectContent = forwardRef<
  ComponentRef<typeof SelectPrimitive.Content>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, position = 'popper', ...props }, ref) => (
  <SelectPrimitive.Content
    ref={ref}
    position={position}
    className={cn(styles.surfaceFloating, styles.selectContent, className)}
    {...props}
  />
));

SelectContent.displayName = 'SelectContent';

/**
 * `SelectViewport` is the scrolling area that contains the items.
 *
 * ## Features
 * - Place it inside `SelectContent`
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - Native attributes of the element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const SelectViewport = forwardRef<
  ComponentRef<typeof SelectPrimitive.Viewport>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Viewport ref={ref} className={cn(styles.selectViewport, className)} {...props} />
));

SelectViewport.displayName = 'SelectViewport';

/**
 * `SelectLabel` is the heading of a `SelectGroup`.
 *
 * ## Features
 * - Not selectable
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectGroup>
 *           <SelectLabel>Team</SelectLabel>
 *           <SelectItem value='admin'>Admin</SelectItem>
 *         </SelectGroup>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - Native attributes of the element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const SelectLabel = forwardRef<
  ComponentRef<typeof SelectPrimitive.Label>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label ref={ref} className={cn(styles.selectLabel, className)} {...props} />
));

SelectLabel.displayName = 'SelectLabel';

/**
 * Props of {@link SelectItem}.
 *
 * ### Props
 * - `indicator` - Custom mark (`ReactNode`)
 * - `showIndicator` - Renders the mark (`boolean`)
 * - Radix `Select.Item` props such as `value` and `disabled`
 */
export type SelectItemProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
  /**
   * Mark of the selected item. Replaces the check icon.
   */
  indicator?: ReactNode;
  /**
   * Renders the mark.
   * @default true
   */
  showIndicator?: boolean;
};

/**
 * `SelectItem` is one option. `value` must be a non-empty string.
 *
 * ## Features
 * - Check mark for the selected option
 * - `children` become the item text
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - `value` - Value of the option (`string`, required)
 * - `disabled` - Disables the option (`boolean`)
 * - `textValue` - Typeahead text (`string`)
 * - `indicator`, `showIndicator` - Mark settings
 * - `asChild` - Use the child element; add `SelectItemText` yourself
 *
 * ### Returns
 * - A `<div role="option">`; `ref` points to it
 */
export const SelectItem = forwardRef<ComponentRef<typeof SelectPrimitive.Item>, SelectItemProps>(
  ({ className, children, indicator, showIndicator = true, asChild, ...props }, ref) => (
    <SelectPrimitive.Item
      ref={ref}
      asChild={asChild}
      className={cn(styles.selectItem, className)}
      {...props}
    >
      {asChild
        ? children
        : (
          <>
            {showIndicator && (
              <SelectItemIndicator className={styles.selectItemIndicator}>
                {indicator ?? <CheckIcon />}
              </SelectItemIndicator>
            )}
            <SelectItemText>{children}</SelectItemText>
          </>
        )}
    </SelectPrimitive.Item>
  )
);

SelectItem.displayName = 'SelectItem';

/**
 * `SelectItemText` is the text of an item that the trigger shows after selection.
 *
 * ## Features
 * - `SelectItem` already includes it
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin' asChild>
 *           <div>
 *             <SelectItemIndicator>*</SelectItemIndicator>
 *             <SelectItemText>Admin</SelectItemText>
 *           </div>
 *         </SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - Native attributes of the element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const SelectItemText = forwardRef<
  ComponentRef<typeof SelectPrimitive.ItemText>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.ItemText>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ItemText ref={ref} className={cn(styles.selectItemText, className)} {...props} />
));

SelectItemText.displayName = 'SelectItemText';

/**
 * `SelectItemIndicator` renders its children only for the selected item.
 *
 * ## Features
 * - `SelectItem` already includes it
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin' asChild>
 *           <div>
 *             <SelectItemIndicator>*</SelectItemIndicator>
 *             <SelectItemText>Admin</SelectItemText>
 *           </div>
 *         </SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - Native attributes of the element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<span>` while selected, otherwise nothing
 */
export const SelectItemIndicator = forwardRef<
  ComponentRef<typeof SelectPrimitive.ItemIndicator>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.ItemIndicator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ItemIndicator
    ref={ref}
    className={cn(styles.selectItemIndicator, className)}
    {...props}
  />
));

SelectItemIndicator.displayName = 'SelectItemIndicator';

/**
 * Props of {@link SelectScrollUpButton}.
 *
 * ### Props
 * - `icon` - Custom icon (`ReactNode`)
 * - Radix scroll button props
 */
type SelectScrollUpButtonProps = ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton> & {
  /**
   * Custom icon instead of the chevron.
   */
  icon?: ReactNode;
};

/**
 * `SelectScrollUpButton` scrolls a long list up.
 *
 * ## Features
 * - Shown only when there is more to scroll
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectScrollUpButton />
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *       <SelectScrollDownButton />
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - `icon` - Custom icon (`ReactNode`)
 * - `children` - Replaces the icon
 * - `asChild` - Use the child element
 *
 * ### Returns
 * - A `<div>` while scrolling is possible; `ref` points to it
 */
export const SelectScrollUpButton = forwardRef<
  ComponentRef<typeof SelectPrimitive.ScrollUpButton>,
  SelectScrollUpButtonProps
>(({ className, children, icon, asChild, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    asChild={asChild}
    className={cn(styles.selectScrollButton, className)}
    {...props}
  >
    {asChild ? children : children ?? icon ?? <ChevronUpIcon />}
  </SelectPrimitive.ScrollUpButton>
));

SelectScrollUpButton.displayName = 'SelectScrollUpButton';

/**
 * Props of {@link SelectScrollDownButton}.
 *
 * ### Props
 * - `icon` - Custom icon (`ReactNode`)
 * - Radix scroll button props
 */
type SelectScrollDownButtonProps = ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton> & {
  /**
   * Custom icon instead of the chevron.
   */
  icon?: ReactNode;
};

/**
 * `SelectScrollDownButton` scrolls a long list down.
 *
 * ## Features
 * - Shown only when there is more to scroll
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectScrollUpButton />
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *       <SelectScrollDownButton />
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - `icon` - Custom icon (`ReactNode`)
 * - `children` - Replaces the icon
 * - `asChild` - Use the child element
 *
 * ### Returns
 * - A `<div>` while scrolling is possible; `ref` points to it
 */
export const SelectScrollDownButton = forwardRef<
  ComponentRef<typeof SelectPrimitive.ScrollDownButton>,
  SelectScrollDownButtonProps
>(({ className, children, icon, asChild, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    asChild={asChild}
    className={cn(styles.selectScrollButton, className)}
    {...props}
  >
    {asChild ? children : children ?? icon ?? <ChevronDownIcon />}
  </SelectPrimitive.ScrollDownButton>
));

SelectScrollDownButton.displayName = 'SelectScrollDownButton';

/**
 * `SelectSeparator` is a line between options.
 *
 * ## Features
 * - Skipped by the keyboard
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectSeparator />
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - Native attributes of the element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const SelectSeparator = forwardRef<
  ComponentRef<typeof SelectPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator ref={ref} className={cn(styles.selectSeparator, className)} {...props} />
));

SelectSeparator.displayName = 'SelectSeparator';

/**
 * `SelectArrow` is an arrow from the list to the trigger. It works with `position="popper"`.
 *
 * ## Features
 * - Place it inside `SelectContent`
 *
 * ## Examples
 * ```tsx
 * <Select value={plan} onValueChange={setPlan}>
 *   <SelectTrigger aria-label='Role'>
 *     <SelectValue placeholder='Pick a role' />
 *   </SelectTrigger>
 *   <SelectPortal>
 *     <SelectContent>
 *       <SelectViewport>
 *         <SelectItem value='admin'>Admin</SelectItem>
 *         <SelectItem value='viewer'>Viewer</SelectItem>
 *       </SelectViewport>
 *       <SelectArrow />
 *     </SelectContent>
 *   </SelectPortal>
 * </Select>
 * ```
 *
 * ### Props
 * - `width`, `height` - Size in px (`number`)
 * - `className` - Extra class
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const SelectArrow = forwardRef<
  ComponentRef<typeof SelectPrimitive.Arrow>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Arrow ref={ref} className={cn(styles.selectArrow, className)} {...props} />
));

SelectArrow.displayName = 'SelectArrow';
