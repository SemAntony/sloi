---
'@sloi/ui-kit': minor
---

New public CSS custom properties `--sloi-scale-accent-1..11` and `--sloi-scale-gray-1..11` (the role scales). They default to the `blue` and `slate` palette steps, and every semantic colour that used `blue` or `slate` now reaches it through them, so the rendered colours are unchanged in both themes. They are the hook for the upcoming `data-accent` and `data-gray` presets; you can already override them on any element to retheme a subtree. Components keep using semantic tokens only.
