# Documentation standard (TSDoc)

Every public export must explain itself on hover in the IDE. Comments are written in English.

## Components

Every component, **including every compound part** (`DialogTrigger`, `DropdownMenuItem`, aliases such as `DialogRoot`), gets the full format:

````tsx
/**
 * `Button` triggers an action. Use `asChild` with a link for navigation.
 *
 * ## Features
 * - Four variants and three sizes
 * - Loading state that keeps focus
 *
 * ## Examples
 * ```tsx
 * <Button variant='secondary' onClick={save}>Save</Button>
 * ```
 *
 * ### Props
 * - `variant` - Visual style (`'primary' | 'secondary' | 'ghost' | 'danger'`, defaults to `'primary'`)
 *
 * ### Returns
 * - A `<button type="button">`; `ref` points to it
 */
````

Rules:

- A compound part shows an example in which it sits inside its parent.
- `### Props` lists own props and the inherited props a user needs most.
- Do not promise behavior that is not implemented or tested.

## Props

Each prop declared in this repository has a description: meaning, values, `@default`. Inherited HTML and Radix props are not redeclared.

Every props type also gets a summary comment with a `### Props` list, one line per prop.

## Other exports

- Functions and hooks: description, `@param`, `@returns`, `@example`.
- Types and constants: at least one sentence.
- Icons: one sentence.

## Check

```bash
pnpm docs:check              # everything
pnpm docs:check ui/button    # one folder
```
