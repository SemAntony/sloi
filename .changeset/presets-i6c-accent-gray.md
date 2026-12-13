---
'@sloi/ui-kit': minor
---

Optional colour presets: `@sloi/ui-kit/presets/accent-<family>.css` (17 families) and `@sloi/ui-kit/presets/gray-<family>.css` (5 families). Import the ones you need after `styles.css` and set `data-accent` / `data-gray` on `<html>` or on any element to retheme its subtree; it works together with `data-theme="dark"`, nested in either direction. Every accent x gray combination passes the WCAG AA contrast pairs in both themes, so some bright families use a one-step darker primary button in the light theme. Nothing changes for apps that do not import a preset.
