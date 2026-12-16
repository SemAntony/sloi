---
'@sloi/ui-kit': minor
---

All package CSS (`styles.css`, `base.css`, `presets/*.css`) now lives in `@layer sloi`, so a plain consumer class overrides kit styles without raising specificity or using `!important`. Declare the layer order once at the top of your main stylesheet: `@layer base, sloi, components, utilities;`. Behaviour change: an unlayered global reset such as `button { padding: 0 }` now beats kit styles (it used to lose); move such resets into `@layer base { ... }`. Requires Chrome 99, Safari 15.4 or Firefox 97. `@sloi/tokens/css/*` files stay unlayered.
