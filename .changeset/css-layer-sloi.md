---
'@sloi/ui-kit': minor
---

New opt-in cascade layer build: `@sloi/ui-kit/layered/styles.css`, `@sloi/ui-kit/layered/base.css` and `@sloi/ui-kit/layered/presets/*.css` contain the same rules as the default files, wrapped in `@layer sloi`, so a plain consumer class overrides kit styles without raising specificity or using `!important`. Declare the layer order once at the top of your main stylesheet: `@layer base, sloi, components, utilities;`. Use the layered files for everything you import (styles, base and presets), never a mix. The default `styles.css`, `base.css` and `presets/*.css` are unchanged and stay unlayered; a layer by default is planned for 2.0.0. Layers need Chrome 99, Safari 15.4 or Firefox 97.
