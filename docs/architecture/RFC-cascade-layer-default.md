# RFC: cascade layer `sloi` by default (2.0.0)

Status: accepted by Sem 2026-12-25 (ROADMAP D50).

## Problem

Consumers had to raise specificity or use `!important` to override kit styles. The layered copies added in D49 were opt-in.

## Goals

1. A plain consumer class overrides kit styles.
2. Utility layers (for example Tailwind v4) override kit styles.

## Non-goals

1. The kit does not declare the layer order.
2. No support for browsers without cascade layers.

## API

`styles.css`, `base.css` and `presets/*.css` are wrapped in `@layer sloi`, including tokens. `layered/*` stays as deprecated aliases until the next major.

## A11y

No change of markup, keyboard behavior or ARIA.

## Migration

`docs/adoption/migration-2.0.md`.

## Risks

1. Unlayered global resets in consumer apps start to override components.
2. Browsers older than Chrome 99, Safari 15.4 and Firefox 97 show unstyled components.

The plan asked to wait for feedback on `layered/*` in 1.x first; Sem decided not to wait.

## Acceptance

`verify-exports` checks that every CSS file is layered; `verify:layers` checks the cascade in Chromium, Firefox and WebKit.
