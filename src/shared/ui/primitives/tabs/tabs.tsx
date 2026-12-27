import { Tabs as TabsPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { useTabsController } from '@sloi/headless-core';
import { cn } from '../../../lib/cn/cn';
import styles from './tabs.module.scss';

/**
 * `Tabs` switches between panels of content.
 *
 * ## Features
 * - Arrow key navigation
 * - Controlled or uncontrolled
 *
 * ## Examples
 * ```tsx
 * <Tabs defaultValue='profile'>
 *   <TabsList aria-label='Settings'>
 *     <TabsTrigger value='profile'>Profile</TabsTrigger>
 *     <TabsTrigger value='team'>Team</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value='profile'>Profile settings</TabsContent>
 *   <TabsContent value='team'>Team settings</TabsContent>
 * </Tabs>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue` - Active tab (`string`)
 * - `onValueChange` - Called with the new tab
 * - `orientation` - `'horizontal'` (default) or `'vertical'`
 * - `activationMode` - `'automatic'` (default, on focus) or `'manual'`
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const Tabs = forwardRef<
  ComponentRef<typeof TabsPrimitive.Root>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Root>
>(({ className, value, defaultValue, onValueChange, ...props }, ref) => {
  const controller = useTabsController({
    value,
    defaultValue,
    onValueChange
  });

  return (
    <TabsPrimitive.Root
      ref={ref}
      value={controller.value}
      onValueChange={controller.onValueChange}
      className={cn(styles.tabsRoot, className)}
      {...props}
    />
  );
});

Tabs.displayName = 'Tabs';
/**
 * `TabsRoot` is an alias of `Tabs`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <TabsRoot defaultValue='profile'>
 *   <TabsList aria-label='Settings'>
 *     <TabsTrigger value='profile'>Profile</TabsTrigger>
 *     <TabsTrigger value='team'>Team</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value='profile'>Profile settings</TabsContent>
 *   <TabsContent value='team'>Team settings</TabsContent>
 * </TabsRoot>
 * ```
 *
 * ### Props
 * - `value`, `defaultValue` - Active tab (`string`)
 * - `onValueChange` - Called with the new tab
 * - `orientation` - `'horizontal'` (default) or `'vertical'`
 * - `activationMode` - `'automatic'` (default, on focus) or `'manual'`
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const TabsRoot = Tabs;

/**
 * `TabsList` contains the tab buttons.
 *
 * ## Features
 * - One tab stop for the whole list
 *
 * ## Examples
 * ```tsx
 * <Tabs defaultValue='profile'>
 *   <TabsList aria-label='Settings'>
 *     <TabsTrigger value='profile'>Profile</TabsTrigger>
 *     <TabsTrigger value='team'>Team</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value='profile'>Profile settings</TabsContent>
 *   <TabsContent value='team'>Team settings</TabsContent>
 * </Tabs>
 * ```
 *
 * ### Props
 * - `loop` - Wraps keyboard focus (`boolean`, defaults to `true`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div role="tablist">`; `ref` points to it
 */
export const TabsList = forwardRef<
  ComponentRef<typeof TabsPrimitive.List>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List ref={ref} className={cn(styles.tabsList, className)} {...props} />
));

TabsList.displayName = 'TabsList';

/**
 * `TabsTrigger` is the button of one tab.
 *
 * ## Features
 * - Linked to the content with the same `value`
 *
 * ## Examples
 * ```tsx
 * <Tabs defaultValue='profile'>
 *   <TabsList aria-label='Settings'>
 *     <TabsTrigger value='profile'>Profile</TabsTrigger>
 *     <TabsTrigger value='team'>Team</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value='profile'>Profile settings</TabsContent>
 *   <TabsContent value='team'>Team settings</TabsContent>
 * </Tabs>
 * ```
 *
 * ### Props
 * - `value` - Id of the tab (`string`, required)
 * - `disabled` - Disables it (`boolean`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<button role="tab">`; `ref` points to it
 */
export const TabsTrigger = forwardRef<
  ComponentRef<typeof TabsPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger ref={ref} className={cn(styles.tabsTrigger, className)} {...props} />
));

TabsTrigger.displayName = 'TabsTrigger';

/**
 * `TabsContent` is the panel of one tab.
 *
 * ## Features
 * - Rendered only while active
 *
 * ## Examples
 * ```tsx
 * <Tabs defaultValue='profile'>
 *   <TabsList aria-label='Settings'>
 *     <TabsTrigger value='profile'>Profile</TabsTrigger>
 *     <TabsTrigger value='team'>Team</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value='profile'>Profile settings</TabsContent>
 *   <TabsContent value='team'>Team settings</TabsContent>
 * </Tabs>
 * ```
 *
 * ### Props
 * - `value` - Id of the tab (`string`, required)
 * - `forceMount` - Keep it mounted (`true`)
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div role="tabpanel">`; `ref` points to it
 */
export const TabsContent = forwardRef<
  ComponentRef<typeof TabsPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content ref={ref} className={cn(styles.tabsContent, className)} {...props} />
));

TabsContent.displayName = 'TabsContent';
