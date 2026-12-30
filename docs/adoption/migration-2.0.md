# Migrating to 2.0

## `DatePicker` and `DataTableV2` moved out of the root entry

Import them from their subpaths. The components and props are the same.

```diff
-import { Button, DatePicker, DataTableV2 } from '@sloi/ui-kit';
+import { Button } from '@sloi/ui-kit';
+import { DatePicker } from '@sloi/ui-kit/date-picker';
+import { DataTableV2 } from '@sloi/ui-kit/data-table-v2';
```

Their types moved with them: `DatePicker*` types are in `@sloi/ui-kit/date-picker`; `DataTableV2*` types and `DataTablePinSide` are in `@sloi/ui-kit/data-table-v2`.

## Behavior changes

- `NumberField` clamps a typed value to `min` and `max` on blur, not while typing.
- `DatePicker` in `range` mode needs two different days; `required` now blocks form submission; an explicit `locale` translates the calendar.
- `FileUploader` with `name` sends its files with the surrounding form. The `<input type="file">` itself no longer has the `name` attribute.
- `Combobox` lists all options when reopened after a selection.

## Styles are now in `@layer sloi`

`styles.css`, `base.css` and `presets/*.css` are wrapped in the `sloi` cascade layer.

```diff
-import '@sloi/ui-kit/layered/styles.css';
+import '@sloi/ui-kit/styles.css';
```

The `layered/*` paths still work but are deprecated.

Check your app:

1. Declare the layer order once, before any import: `@layer base, sloi, components, utilities;`.
2. Unlayered global resets such as `button { padding: 0 }` now beat component styles. Move them into `@layer base { ... }`.
3. Unlayered classes of your own now beat component styles regardless of specificity.
4. Browsers without cascade layers (before Chrome 99, Safari 15.4, Firefox 97) ignore the styles completely.

Before:

```css
button { padding: 0; } /* lost to the kit */
```

After:

```css
@layer base, sloi, components, utilities;

@layer base {
  button { padding: 0; } /* still loses to the kit */
}
```
