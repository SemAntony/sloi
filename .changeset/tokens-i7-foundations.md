---
'@sloi/ui-kit': minor
---

New foundation tokens: `--sloi-radius-full` (pill and circle shapes), `--sloi-font-size-150` (0.8125rem, the small text size) and the layer scale `--sloi-z-overlay` (50), `--sloi-z-modal` (51), `--sloi-z-toast` (100). Component styles now read durations, spacing, font sizes, radii and layers from the tokens instead of raw values. Values are unchanged apart from two transitions: 150ms became 140ms and 200ms became 220ms. Nothing changes for apps that do not override these tokens.
