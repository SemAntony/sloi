import { describe, expect, it } from 'vitest'
import { LAYER_NAME, wrapInLayer } from '../../scripts/layer-css.mjs'

// ROADMAP D49: the built CSS goes into `@layer sloi`, so any unlayered consumer rule wins without a specificity fight.
describe('wrapInLayer', () => {
  const css = '.a{color:red}@media (min-width:40em){.a{color:blue}}@keyframes spin{to{transform:rotate(1turn)}}'

  it('puts the whole file into a single @layer sloi block', () => {
    const wrapped = wrapInLayer(css)

    expect(LAYER_NAME).toBe('sloi')
    expect(wrapped.startsWith('@layer sloi {')).toBe(true)
    expect(wrapped.trimEnd().endsWith('}')).toBe(true)
    expect(wrapped).toContain(css)
  })

  it('keeps @charset as the very first rule, outside the layer', () => {
    const wrapped = wrapInLayer(`@charset "UTF-8";${css}`)

    expect(wrapped.startsWith('@charset "UTF-8";@layer sloi {')).toBe(true)
    expect(wrapped.match(/@charset/g)).toHaveLength(1)
  })

  it('keeps a byte order mark in front of @charset', () => {
    expect(wrapInLayer(`\uFEFF@charset "UTF-8";\n${css}`).startsWith('\uFEFF@charset "UTF-8";\n@layer sloi {')).toBe(true)
  })

  it('is idempotent: wrapping an already wrapped file changes nothing', () => {
    const once = wrapInLayer(`@charset "UTF-8";${css}`)

    expect(wrapInLayer(once)).toBe(once)
    expect(wrapInLayer(wrapInLayer(css))).toBe(wrapInLayer(css))
  })

  it('refuses @import, which cannot live inside a layer block', () => {
    expect(() => wrapInLayer('@import url("x.css");.a{color:red}')).toThrow(/@import/)
  })
})
