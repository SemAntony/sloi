import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
// @ts-expect-error: plain ESM script without type declarations
import { listPresets, presetMatrix } from '../../packages/tokens/scripts/preset-contrast.mjs'

// ROADMAP I6b: presets data-accent / data-gray are generated from the palette and must stay accessible in every combination.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const tokensDir = path.join(repoRoot, 'packages/tokens')
const config = JSON.parse(fs.readFileSync(path.join(tokensDir, 'scripts/contrast-pairs.json'), 'utf8'))

interface Preset {
  family: string
  light: Record<string, string>
  dark: Record<string, string>
}
const presets = listPresets(path.join(tokensDir, 'src/presets')) as { accent: Preset[]; gray: Preset[] }

describe('accent and gray presets', () => {
  it('cover 17 accent families and 5 gray families', () => {
    expect(presets.accent.map((preset) => preset.family)).toEqual([
      'amber', 'blue', 'cyan', 'emerald', 'fuchsia', 'green', 'indigo', 'lime', 'orange',
      'pink', 'purple', 'red', 'rose', 'sky', 'teal', 'violet', 'yellow'
    ])
    expect(presets.gray.map((preset) => preset.family)).toEqual(['gray', 'neutral', 'slate', 'stone', 'zinc'])
  })

  it('pass every required contrast pair in all 85 accent x gray combinations, in both themes', () => {
    const { rows, combinations } = presetMatrix({ config, dir: path.join(tokensDir, 'src') })

    expect(combinations).toBe(85)
    expect(rows).toEqual([])
  })

  it('redeclare the dependent semantic tokens, not only the scale, so that they work on any subtree', () => {
    const violet = presets.accent.find((preset) => preset.family === 'violet')!
    const stone = presets.gray.find((preset) => preset.family === 'stone')!

    // direct users of the scale and an alias chain (field-border-focus -> focus-ring -> scale)
    expect(violet.light['--sloi-interactive-primary-bg']).toBe('var(--sloi-scale-accent-7)')
    expect(violet.light['--sloi-field-border-focus']).toBe('var(--sloi-focus-ring)')
    expect(violet.dark['--sloi-interactive-primary-bg']).toBe('var(--sloi-scale-accent-5)')
    // surfaces that used neutral/gray/zinc follow the chosen gray, and so does an alias chain (field-bg -> surface-base)
    expect(stone.light['--sloi-surface-canvas']).toBe('var(--sloi-palette-stone-1)')
    expect(stone.light['--sloi-field-bg']).toBe('var(--sloi-surface-base)')
    expect(stone.dark['--sloi-surface-canvas']).toBe('var(--sloi-scale-gray-11)')
  })

  it('never declare the same token from both kinds, so the result does not depend on import order', () => {
    const names = (list: Preset[]) => new Set(list.flatMap((preset) => [...Object.keys(preset.light), ...Object.keys(preset.dark)]).filter((name) => !name.startsWith('--sloi-scale-')))
    const accent = names(presets.accent)
    const shared = [...names(presets.gray)].filter((name) => accent.has(name))

    expect(shared).toEqual([])
  })
})
