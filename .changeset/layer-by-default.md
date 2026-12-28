---
'@sloi/ui-kit': major
---

**Breaking:** `styles.css`, `base.css` and `presets/*.css` are now inside `@layer sloi`. Unlayered CSS of your app, including global resets, overrides component styles. Before: `button { padding: 0 }` lost to the kit. After: put it in `@layer base` and declare `@layer base, sloi, components, utilities;`. Requires Chrome 99, Safari 15.4, Firefox 97. `layered/*` paths are deprecated. See `docs/adoption/migration-2.0.md`.
