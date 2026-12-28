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
