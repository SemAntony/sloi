import { Form as FormPrimitive } from 'radix-ui';
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react';
import { cn } from '../../../lib/cn/cn';
import styles from './form.module.scss';

/**
 * `Form` is a form with validation based on native constraints (Radix Form).
 *
 * ## Features
 * - Messages per validity state
 * - Server errors through `serverInvalid` and `onClearServerErrors`
 * - For controlled validation use `Field` with its `error` prop
 *
 * ## Examples
 * ```tsx
 * <Form onSubmit={(event) => { event.preventDefault(); save(); }}>
 *   <FormField name='email'>
 *     <FormLabel>Email</FormLabel>
 *     <FormControl type='email' required />
 *     <FormMessage match='valueMissing'>Enter your email</FormMessage>
 *     <FormMessage match='typeMismatch'>Enter a valid email</FormMessage>
 *   </FormField>
 *   <FormSubmit asChild>
 *     <Button type='submit'>Send</Button>
 *   </FormSubmit>
 * </Form>
 * ```
 *
 * ### Props
 * - `onClearServerErrors` - Called when server errors should be cleared
 * - Native `<form>` attributes such as `onSubmit`
 *
 * ### Returns
 * - A `<form>`; `ref` points to it
 */
export const Form = forwardRef<
  ComponentRef<typeof FormPrimitive.Root>,
  ComponentPropsWithoutRef<typeof FormPrimitive.Root>
>(({ className, ...props }, ref) => (
  <FormPrimitive.Root ref={ref} className={cn(styles.formRoot, className)} {...props} />
));

Form.displayName = 'Form';

/**
 * `FormRoot` is an alias of `Form`.
 *
 * ## Features
 * - Same component and props
 *
 * ## Examples
 * ```tsx
 * <Form onSubmit={(event) => { event.preventDefault(); save(); }}>
 *   <FormField name='email'>
 *     <FormLabel>Email</FormLabel>
 *     <FormControl type='email' required />
 *     <FormMessage match='valueMissing'>Enter your email</FormMessage>
 *     <FormMessage match='typeMismatch'>Enter a valid email</FormMessage>
 *   </FormField>
 *   <FormSubmit asChild>
 *     <Button type='submit'>Send</Button>
 *   </FormSubmit>
 * </Form>
 * ```
 *
 * ### Props
 * - Same as `Form`
 *
 * ### Returns
 * - A `<form>`; `ref` points to it
 */
export const FormRoot = Form;

/**
 * `FormField` groups the label, control and messages of one field.
 *
 * ## Features
 * - Gives the control its `name`
 * - Links the label and messages to the control
 *
 * ## Examples
 * ```tsx
 * <Form onSubmit={(event) => { event.preventDefault(); save(); }}>
 *   <FormField name='email'>
 *     <FormLabel>Email</FormLabel>
 *     <FormControl type='email' required />
 *     <FormMessage match='valueMissing'>Enter your email</FormMessage>
 *     <FormMessage match='typeMismatch'>Enter a valid email</FormMessage>
 *   </FormField>
 *   <FormSubmit asChild>
 *     <Button type='submit'>Send</Button>
 *   </FormSubmit>
 * </Form>
 * ```
 *
 * ### Props
 * - `name` - Name of the field (`string`, required)
 * - `serverInvalid` - Marks the field invalid by the server (`boolean`)
 * - Native `<div>` attributes
 *
 * ### Returns
 * - A `<div>`; `ref` points to it
 */
export const FormField = forwardRef<
  ComponentRef<typeof FormPrimitive.Field>,
  ComponentPropsWithoutRef<typeof FormPrimitive.Field>
>(({ className, ...props }, ref) => (
  <FormPrimitive.Field ref={ref} className={cn(styles.formField, className)} {...props} />
));

FormField.displayName = 'FormField';

/**
 * `FormLabel` is the label of a `FormField`.
 *
 * ## Features
 * - Linked to the control automatically
 *
 * ## Examples
 * ```tsx
 * <Form onSubmit={(event) => { event.preventDefault(); save(); }}>
 *   <FormField name='email'>
 *     <FormLabel>Email</FormLabel>
 *     <FormControl type='email' required />
 *     <FormMessage match='valueMissing'>Enter your email</FormMessage>
 *     <FormMessage match='typeMismatch'>Enter a valid email</FormMessage>
 *   </FormField>
 *   <FormSubmit asChild>
 *     <Button type='submit'>Send</Button>
 *   </FormSubmit>
 * </Form>
 * ```
 *
 * ### Props
 * - Native `<label>` attributes
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<label>`; `ref` points to it
 */
export const FormLabel = forwardRef<
  ComponentRef<typeof FormPrimitive.Label>,
  ComponentPropsWithoutRef<typeof FormPrimitive.Label>
>(({ className, ...props }, ref) => (
  <FormPrimitive.Label ref={ref} className={cn(styles.label, className)} {...props} />
));

FormLabel.displayName = 'FormLabel';

/**
 * `FormControl` is the input of a `FormField`.
 *
 * ## Features
 * - Reports native validity
 * - Use `asChild` for your own control
 *
 * ## Examples
 * ```tsx
 * <Form onSubmit={(event) => { event.preventDefault(); save(); }}>
 *   <FormField name='email'>
 *     <FormLabel>Email</FormLabel>
 *     <FormControl type='email' required />
 *     <FormMessage match='valueMissing'>Enter your email</FormMessage>
 *     <FormMessage match='typeMismatch'>Enter a valid email</FormMessage>
 *   </FormField>
 *   <FormSubmit asChild>
 *     <Button type='submit'>Send</Button>
 *   </FormSubmit>
 * </Form>
 * ```
 *
 * ### Props
 * - `asChild` - Use the child control (`boolean`)
 * - Native `<input>` attributes such as `type` and `required`
 *
 * ### Returns
 * - An `<input>` or the child control; `ref` points to it
 */
export const FormControl = forwardRef<
  ComponentRef<typeof FormPrimitive.Control>,
  ComponentPropsWithoutRef<typeof FormPrimitive.Control>
>(({ className, ...props }, ref) => (
  <FormPrimitive.Control ref={ref} className={cn(styles.control, className)} {...props} />
));

FormControl.displayName = 'FormControl';

/**
 * `FormMessage` is a validation message shown when the control fails a native constraint.
 *
 * ## Features
 * - Shown by `match`, for example `valueMissing`
 * - For controlled validation use `Field`, which sets `aria-describedby` and `aria-invalid` itself
 *
 * ## Examples
 * ```tsx
 * <Form onSubmit={(event) => { event.preventDefault(); save(); }}>
 *   <FormField name='email'>
 *     <FormLabel>Email</FormLabel>
 *     <FormControl type='email' required />
 *     <FormMessage match='valueMissing'>Enter your email</FormMessage>
 *     <FormMessage match='typeMismatch'>Enter a valid email</FormMessage>
 *   </FormField>
 *   <FormSubmit asChild>
 *     <Button type='submit'>Send</Button>
 *   </FormSubmit>
 * </Form>
 * ```
 *
 * ### Props
 * - `match` - Validity state or a custom check function
 * - `forceMatch` - Always show it (`boolean`)
 * - `name` - Field name when used outside `FormField`
 *
 * ### Returns
 * - A `<span>`; `ref` points to it
 */
export const FormMessage = forwardRef<
  ComponentRef<typeof FormPrimitive.Message>,
  ComponentPropsWithoutRef<typeof FormPrimitive.Message>
>(({ className, ...props }, ref) => (
  <FormPrimitive.Message ref={ref} className={cn(styles.formMessage, className)} {...props} />
));

FormMessage.displayName = 'FormMessage';

/**
 * `FormSubmit` is the submit button of a `Form`.
 *
 * ## Features
 * - Use `asChild` with `Button` for design system styles
 *
 * ## Examples
 * ```tsx
 * <Form onSubmit={(event) => { event.preventDefault(); save(); }}>
 *   <FormField name='email'>
 *     <FormLabel>Email</FormLabel>
 *     <FormControl type='email' required />
 *     <FormMessage match='valueMissing'>Enter your email</FormMessage>
 *     <FormMessage match='typeMismatch'>Enter a valid email</FormMessage>
 *   </FormField>
 *   <FormSubmit asChild>
 *     <Button type='submit'>Send</Button>
 *   </FormSubmit>
 * </Form>
 * ```
 *
 * ### Props
 * - Native `<button>` attributes
 * - `asChild` - Merge into the child element (`boolean`)
 * - `className` - Extra class
 *
 * ### Returns
 * - A `<button>`; `ref` points to it
 */
export const FormSubmit = forwardRef<
  ComponentRef<typeof FormPrimitive.Submit>,
  ComponentPropsWithoutRef<typeof FormPrimitive.Submit>
>(({ className, ...props }, ref) => (
  <FormPrimitive.Submit ref={ref} className={cn(styles.formSubmit, className)} {...props} />
));

FormSubmit.displayName = 'FormSubmit';

/**
 * `FormValidityState` gives the native `ValidityState` of a field to a render function.
 *
 * ## Features
 * - For custom error markup
 *
 * ## Examples
 * ```tsx
 * <Form>
 *   <FormField name='email'>
 *     <FormControl required />
 *     <FormValidityState>
 *       {(validity) => <span>{validity?.valueMissing ? 'Required' : ''}</span>}
 *     </FormValidityState>
 *   </FormField>
 * </Form>
 * ```
 *
 * ### Props
 * - `children` - `(validity: ValidityState | undefined) => ReactNode`
 * - `name` - Field name when used outside `FormField`
 *
 * ### Returns
 * - The result of `children`
 */
export const FormValidityState = (props: ComponentPropsWithoutRef<typeof FormPrimitive.ValidityState>) => (
  <FormPrimitive.ValidityState {...props} />
);

FormValidityState.displayName = 'FormValidityState';
