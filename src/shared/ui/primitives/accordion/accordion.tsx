import { Accordion as AccordionPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ReactNode } from 'react';
import { cn } from '../../../lib/cn/cn';
import { ChevronDownIcon } from '../_internal/common';
import styles from './accordion.module.scss';

/**
 * `Accordion` is a list of sections that expand and collapse.
 *
 * ## Features
 * - One or several open sections
 * - Keyboard navigation
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <Accordion type='single' collapsible>
 *   <AccordionItem value='shipping'>
 *     <AccordionHeader>
 *       <AccordionTrigger>Shipping</AccordionTrigger>
 *     </AccordionHeader>
 *     <AccordionContent>Delivery takes three days.</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 * ```
 *
 * ### Props
 * - `type` - `'single'` or `'multiple'` (required)
 * - `value`, `defaultValue` - `string` for single, `string[]` for multiple
 * - `onValueChange` - Called with the new value
 * - `collapsible` - Lets the open section close, `single` only
 * - `disabled`, `orientation` - Behavior
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const Accordion = AccordionPrimitive.Root;

/**
 * `AccordionItem` is one section.
 *
 * ## Features
 * - Holds the header and the content
 *
 * ## Examples
 * ```tsx
 * <Accordion type='single' collapsible>
 *   <AccordionItem value='shipping'>
 *     <AccordionHeader>
 *       <AccordionTrigger>Shipping</AccordionTrigger>
 *     </AccordionHeader>
 *     <AccordionContent>Delivery takes three days.</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 * ```
 *
 * ### Props
 * - `value` - Id of the section (`string`, required)
 * - `disabled` - Disables it (`boolean`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const AccordionItem = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Item>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn(styles.accordionItem, className)} {...props} />
));

AccordionItem.displayName = 'AccordionItem';

/**
 * `AccordionHeader` is the heading that wraps the trigger.
 *
 * ## Features
 * - Use `asChild` to change the heading level
 *
 * ## Examples
 * ```tsx
 * <Accordion type='single' collapsible>
 *   <AccordionItem value='shipping'>
 *     <AccordionHeader>
 *       <AccordionTrigger>Shipping</AccordionTrigger>
 *     </AccordionHeader>
 *     <AccordionContent>Delivery takes three days.</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - An `<h3>`; `ref` points to it
 */
export const AccordionHeader = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Header>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Header>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Header
    ref={ref}
    className={cn(styles.accordionHeader, className)}
    {...props}
  />
));

AccordionHeader.displayName = 'AccordionHeader';

/**
 * Props of {@link AccordionTrigger}.
 *
 * ### Props
 * - `icon` - Custom icon (`ReactNode`)
 * - `showIcon` - Shows the icon (`boolean`)
 * - Radix trigger props
 */
export type AccordionTriggerProps = ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> & {
  /**
   * Custom icon instead of the chevron. `null` shows nothing.
   */
  icon?: ReactNode;
  /**
   * Shows the icon.
   * @default true
   */
  showIcon?: boolean;
};

/**
 * `AccordionTrigger` opens and closes its section.
 *
 * ## Features
 * - Built-in chevron that can be replaced or hidden
 *
 * ## Examples
 * ```tsx
 * <Accordion type='single' collapsible>
 *   <AccordionItem value='shipping'>
 *     <AccordionHeader>
 *       <AccordionTrigger>Shipping</AccordionTrigger>
 *     </AccordionHeader>
 *     <AccordionContent>Delivery takes three days.</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 * ```
 *
 * ### Props
 * - `icon` - Custom icon (`ReactNode`)
 * - `showIcon` - Shows the icon (`boolean`, defaults to `true`)
 * - `asChild` - Use the child element; no icon is added
 * - `disabled` - Disables it
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const AccordionTrigger = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(({ className, children, icon, showIcon = true, asChild, ...props }, ref) => {
  const triggerChildren = asChild
    ? children
    : (
      <>
        {children}
        {showIcon && (icon === undefined ? <ChevronDownIcon className={styles.accordionChevron} /> : icon)}
      </>
    );

  return (
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(styles.accordionTrigger, className)}
      asChild={asChild}
      {...props}
    >
      {triggerChildren}
    </AccordionPrimitive.Trigger>
  );
});

AccordionTrigger.displayName = 'AccordionTrigger';

/**
 * `AccordionContent` is the body of a section.
 *
 * ## Features
 * - Rendered while open
 *
 * ## Examples
 * ```tsx
 * <Accordion type='single' collapsible>
 *   <AccordionItem value='shipping'>
 *     <AccordionHeader>
 *       <AccordionTrigger>Shipping</AccordionTrigger>
 *     </AccordionHeader>
 *     <AccordionContent>Delivery takes three days.</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 * ```
 *
 * ### Props
 * - `forceMount` - Keep it mounted (`true`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div role="region">`; `ref` points to it
 */
export const AccordionContent = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Content>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn(styles.accordionContent, className)}
    {...props}
  >
    {children}
  </AccordionPrimitive.Content>
));

AccordionContent.displayName = 'AccordionContent';
