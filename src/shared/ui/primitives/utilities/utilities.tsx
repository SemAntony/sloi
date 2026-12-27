import {
  AccessibleIcon as AccessibleIconPrimitive,
  Direction as DirectionPrimitive,
  Portal as PortalPrimitive,
  Slot as SlotPrimitive,
  VisuallyHidden as VisuallyHiddenPrimitive
} from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ReactNode } from 'react';

/**
 * `AccessibleIcon` gives an icon a text for screen readers.
 *
 * ## Features
 * - Hides the icon and adds hidden text
 *
 * ## Examples
 * ```tsx
 * <AccessibleIcon label='Settings'>
 *   <Icon icon={IconSettings} />
 * </AccessibleIcon>
 * ```
 *
 * ### Props
 * - `label` - Text of the icon (`string`, required)
 * - `children` - One icon element
 *
 * ### Returns
 * - The icon and a visually hidden text
 */
export const AccessibleIcon = AccessibleIconPrimitive.Root;
/**
 * `AccessibleIconRoot` is an alias of `AccessibleIcon`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <AccessibleIconRoot label='Settings'>
 *   <Icon icon={IconSettings} />
 * </AccessibleIconRoot>
 * ```
 *
 * ### Props
 * - `label` - Text of the icon (`string`, required)
 * - `children` - One icon element
 *
 * ### Returns
 * - The icon and a visually hidden text
 */
export const AccessibleIconRoot = AccessibleIcon;

/**
 * Direction of text: left to right or right to left.
 */
export type ReadingDirection = 'ltr' | 'rtl';

/**
 * Props of {@link DirectionProvider}.
 *
 * ### Props
 * - `dir` - `'ltr'` or `'rtl'` (required)
 * - `children` - Content (`ReactNode`)
 */
export type DirectionProviderProps = {
  /**
   * Reading direction: `'ltr'` or `'rtl'`.
   */
  dir: ReadingDirection;
  /**
   * Part of the app that uses this direction.
   */
  children?: ReactNode;
};

/**
 * `DirectionProvider` sets the reading direction for components inside it.
 *
 * ## Features
 * - Affects keyboard navigation and placement
 * - Also set the `dir` attribute in the DOM for styles
 *
 * ## Examples
 * ```tsx
 * <DirectionProvider dir='rtl'>
 *   <Button>Save</Button>
 * </DirectionProvider>
 * ```
 *
 * ### Props
 * - `dir` - `'ltr'` or `'rtl'` (required)
 * - `children` - Content
 *
 * ### Returns
 * - Its children
 */
export const DirectionProvider = ({ dir, children }: DirectionProviderProps) => (
  <DirectionPrimitive.Provider dir={dir}>{children}</DirectionPrimitive.Provider>
);
/**
 * `DirectionProviderRoot` is an alias of `DirectionProvider`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <DirectionProviderRoot dir='rtl'>
 *   <Button>Save</Button>
 * </DirectionProviderRoot>
 * ```
 *
 * ### Props
 * - `dir` - `'ltr'` or `'rtl'` (required)
 * - `children` - Content
 *
 * ### Returns
 * - Its children
 */
export const DirectionProviderRoot = DirectionProvider;

/**
 * Props of {@link Portal}.
 *
 * ### Props
 * - `container` - Target element
 * - `asChild` and native `<div>` attributes
 */
export type PortalProps = ComponentPropsWithoutRef<typeof PortalPrimitive.Root>;

/**
 * `Portal` renders its children outside the parent DOM tree.
 *
 * ## Features
 * - Into `document.body` by default
 *
 * ## Examples
 * ```tsx
 * <Portal>
 *   <div>Floating content</div>
 * </Portal>
 * ```
 *
 * ### Props
 * - `container` - Target element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>` in the container; `ref` points to it
 */
export const Portal = forwardRef<
  ComponentRef<typeof PortalPrimitive.Root>,
  PortalProps
>((props, ref) => <PortalPrimitive.Root ref={ref} {...props} />);

Portal.displayName = 'Portal';
/**
 * `PortalRoot` is an alias of `Portal`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <PortalRoot>
 *   <div>Floating content</div>
 * </PortalRoot>
 * ```
 *
 * ### Props
 * - `container` - Target element
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<div>` in the container; `ref` points to it
 */
export const PortalRoot = Portal;

/**
 * `Slot` passes its props to its only child instead of rendering an element.
 *
 * ## Features
 * - Base of the `asChild` pattern
 * - Merges class names, styles and handlers
 *
 * ## Examples
 * ```tsx
 * <Slot className='link'>
 *   <a href='/docs'>Docs</a>
 * </Slot>
 * ```
 *
 * ### Props
 * - `children` - One element
 * - Any HTML attributes to merge
 *
 * ### Returns
 * - The child element; `ref` points to it
 */
export const Slot = forwardRef<
  ComponentRef<typeof SlotPrimitive.Root>,
  SlotProps
>((props, ref) => <SlotPrimitive.Root ref={ref} {...props} />);

Slot.displayName = 'Slot';
/**
 * `SlotRoot` is an alias of `Slot`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <SlotRoot className='link'>
 *   <a href='/docs'>Docs</a>
 * </SlotRoot>
 * ```
 *
 * ### Props
 * - `children` - One element
 * - Any HTML attributes to merge
 *
 * ### Returns
 * - The child element; `ref` points to it
 */
export const SlotRoot = Slot;

/**
 * Props of {@link Slot}.
 *
 * ### Props
 * - `children` - The element that receives the props
 * - Any HTML attributes to merge
 */
export type SlotProps = ComponentPropsWithoutRef<typeof SlotPrimitive.Root>;
/**
 * Props of {@link Slottable}.
 *
 * ### Props
 * - `children` - The element that becomes the slot
 */
export type SlottableProps = ComponentPropsWithoutRef<typeof SlotPrimitive.Slottable>;

/**
 * `Slottable` marks which child of a `Slot` receives the props when there are several.
 *
 * ## Features
 * - For components with `asChild` and extra content
 *
 * ## Examples
 * ```tsx
 * <Slot className='link'>
 *   <Slottable>
 *     <a href='/docs'>Docs</a>
 *   </Slottable>
 *   <span>new</span>
 * </Slot>
 * ```
 *
 * ### Props
 * - `children` - The element that becomes the slot
 *
 * ### Returns
 * - Its child
 */
export const Slottable = (props: SlottableProps) => <SlotPrimitive.Slottable {...props} />;
/**
 * `SlotSlottable` is an alias of `Slottable`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <Slot className='link'>
 *   <SlotSlottable>
 *     <a href='/docs'>Docs</a>
 *   </SlotSlottable>
 *   <span>new</span>
 * </Slot>
 * ```
 *
 * ### Props
 * - `children` - The element that becomes the slot
 *
 * ### Returns
 * - Its child
 */
export const SlotSlottable = Slottable;

/**
 * Props of {@link VisuallyHidden}.
 *
 * ### Props
 * - `asChild` - Merge into the child element
 * - Native `<span>` attributes
 */
export type VisuallyHiddenProps = ComponentPropsWithoutRef<typeof VisuallyHiddenPrimitive.Root>;

/**
 * `VisuallyHidden` hides content on screen but keeps it for screen readers.
 *
 * ## Features
 * - For labels of icon buttons
 *
 * ## Examples
 * ```tsx
 * <VisuallyHidden>Opens in a new tab</VisuallyHidden>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const VisuallyHidden = forwardRef<
  ComponentRef<typeof VisuallyHiddenPrimitive.Root>,
  VisuallyHiddenProps
>((props, ref) => <VisuallyHiddenPrimitive.Root ref={ref} {...props} />);

VisuallyHidden.displayName = 'VisuallyHidden';
/**
 * `VisuallyHiddenRoot` is an alias of `VisuallyHidden`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <VisuallyHiddenRoot>Opens in a new tab</VisuallyHiddenRoot>
 * ```
 *
 * ### Props
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 * - Native attributes of the element
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const VisuallyHiddenRoot = VisuallyHidden;
