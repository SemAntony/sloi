import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

// ROADMAP I6a: the default accent is blue and the default gray is slate, but semantic tokens must reach them
// only through the role scales, otherwise a preset (data-accent / data-gray) could not switch them.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const colorsCss = fs.readFileSync(path.join(repoRoot, 'packages/tokens/src/colors.css'), 'utf8')

const declarations = [...colorsCss.matchAll(/^\s*(--sloi-[a-z0-9-]+)\s*:\s*(.+?);\s*$/gm)].map(
  ([, name, value]) => ({ name: name!, value: value! })
)

describe('role scales', () => {
  it('default to the blue accent and the slate gray, step for step', () => {
    for (let step = 1; step <= 11; step += 1) {
      expect(declarations.find((entry) => entry.name === `--sloi-scale-accent-${step}`)?.value).toBe(
        `var(--sloi-palette-blue-${step})`
      )
      expect(declarations.find((entry) => entry.name === `--sloi-scale-gray-${step}`)?.value).toBe(
        `var(--sloi-palette-slate-${step})`
      )
    }
  })

  it('are the only place where semantic colors reference blue or slate directly', () => {
    const direct = declarations.filter(
      (entry) => !entry.name.startsWith('--sloi-scale-') && /--sloi-palette-(blue|slate)-/.test(entry.value)
    )

    expect(direct.map((entry) => entry.name)).toEqual([])
  })
})
