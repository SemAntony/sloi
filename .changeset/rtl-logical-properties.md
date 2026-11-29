---
'@sloi/ui-kit': patch
---

RTL support for Tier-1 components: physical `left`/`right` CSS properties are replaced with logical ones (`inset-inline-*`, `padding-inline-*`, `margin-inline-*`, `border-inline-*`, `text-align: start|end`) in Dialog, Modal, DropdownMenu, ContextMenu, Menubar, Select, Switch, Accordion, Table, NumberField, SearchInput, PasswordToggleField, Combobox, DatePicker and DataTableV2. The submenu chevron is mirrored and the Switch thumb moves the other way when an ancestor has `dir="rtl"`. DataTableV2 column resizing (pointer and ArrowLeft/ArrowRight) now follows the text direction. LTR behavior is unchanged. See `docs/adoption/rtl-audit.md` for what remains (DataTableV2 pinning, Toast, NavigationMenu, Progress).
