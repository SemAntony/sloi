import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, describe, expect, it } from 'vitest'
import { analyzeUiKit } from '../../scripts/adoption-metrics'
import {
  computeFoundationsBaseline,
  renderBaselineMarkdownBlock,
  replaceBaselineBlock
} from '../../scripts/foundations-baseline'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

const tempRoots: string[] = []

// Builds a tiny fake repository so the parsing logic is tested independently of the real catalog.
const makeRepo = (files: Record<string, string>) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'foundations-baseline-'))
  tempRoots.push(root)
  for (const [relativePath, content] of Object.entries(files)) {
    const target = path.join(root, relativePath)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, content)
  }
  return root
}

afterEach(() => {
  for (const root of tempRoots.splice(0)) {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

// Mirrors the structure of src/shared/ui/icon/icon-catalog.ts, the single source of truth for the icon set.
const iconsSource = (extra = '') => `
export const ICON_CATALOG_CATEGORIES = [
  'actions',
  'status',
  'files'
] as const;

export const ICON_CATALOG = [
  entry('IconPlus', 'actions'),
  entry('IconMinus', 'actions', false),
  entry('IconCheck', 'status', true)${extra}
] as const;
`

const baseFiles = (): Record<string, string> => ({
  'src/shared/ui/icon/icon-catalog.ts': iconsSource(),
  'packages/tokens/src/palette.css': `:root {
  --sloi-blue-1: #f0f8ff;
  --sloi-blue-2: #e0f0ff;
  --sloi-gray-1: #fafafa;
  --sloi-gray-2: #f0f0f0;
}`,
  'packages/tokens/src/colors.css': `@import './palette.css';

:root {
  --sloi-surface-canvas: var(--sloi-gray-1);
  --sloi-text-primary: var(--sloi-gray-2);
  --sloi-border-primary: var(--sloi-blue-1);
}

[data-theme='dark'] {
  --sloi-surface-canvas: var(--sloi-gray-2);
  --sloi-text-primary: var(--sloi-gray-1);
}`,
  'packages/tokens/src/tokens.css': `@import './colors.css';

:root {
  --sloi-space-1: 0.25rem;
  --sloi-space-2: 0.5rem;
  --sloi-radius-md: 8px;
  --sloi-font-size-500: 1rem;
}`,
  'packages/tokens/source/foundation.json': JSON.stringify({
    space: { '1': { $value: '0.25rem' }, '2': { $value: '0.5rem' } },
    radius: { md: { $value: '8px' } },
    font: { size: { '500': { $value: '1rem' } } }
  })
})

describe('computeFoundationsBaseline', () => {
  it('counts icons per category from the icon catalog, keeping empty categories', () => {
    const baseline = computeFoundationsBaseline(makeRepo(baseFiles()))

    expect(baseline.icons).toEqual({
      total: 3,
      byCategory: { actions: 2, status: 1, files: 0 },
      duplicates: []
    })
  })

  it('reports an icon name that appears in more than one category', () => {
    const files = { ...baseFiles(), 'src/shared/ui/icon/icon-catalog.ts': iconsSource(",\n  entry('IconPlus', 'status')") }
    const baseline = computeFoundationsBaseline(makeRepo(files))

    expect(baseline.icons.total).toBe(4)
    expect(baseline.icons.duplicates).toEqual(['IconPlus'])
  })

  it('counts palette families, shades and primitive tokens', () => {
    const baseline = computeFoundationsBaseline(makeRepo(baseFiles()))

    expect(baseline.palette).toEqual({
      families: 2,
      shades: 2,
      primitiveTokens: 4,
      referencedSteps: 3,
      referencedFamilies: 2,
      unreferencedFamilies: []
    })
  })

  it('reports palette families and steps that no semantic color references', () => {
    const files = baseFiles()
    files['packages/tokens/src/palette.css'] += '\n:root {\n  --sloi-red-1: #fff0f0;\n  --sloi-red-2: #ffe0e0;\n}'
    const baseline = computeFoundationsBaseline(makeRepo(files))

    expect(baseline.palette.primitiveTokens).toBe(6)
    expect(baseline.palette.referencedSteps).toBe(3)
    expect(baseline.palette.referencedFamilies).toBe(2)
    expect(baseline.palette.unreferencedFamilies).toEqual(['red'])
  })

  it('counts role scales separately and resolves them to palette steps when measuring palette usage', () => {
    const files = baseFiles()
    files['packages/tokens/src/colors.css'] = files['packages/tokens/src/colors.css']!.replace(
      ':root {\n',
      ':root {\n  --sloi-scale-accent-1: var(--sloi-blue-1);\n  --sloi-scale-accent-2: var(--sloi-blue-2);\n  --sloi-focus-ring: var(--sloi-scale-accent-2);\n'
    )
    const baseline = computeFoundationsBaseline(makeRepo(files))

    expect(baseline.roleScales).toEqual({ total: 2 })
    expect(baseline.colorTokens.total).toBe(4)
    // blue-1 is used by --sloi-border-primary, blue-2 only through the scale alias; gray-1 and gray-2 are used directly.
    expect(baseline.palette.referencedSteps).toBe(4)
    expect(baseline.palette.referencedFamilies).toBe(2)
  })

  it('splits color tokens into light declarations and dark overrides', () => {
    const baseline = computeFoundationsBaseline(makeRepo(baseFiles()))

    expect(baseline.colorTokens).toEqual({ total: 3, darkOverrides: 2, darkOnly: [] })
  })

  it('reports dark-only names that have no light counterpart', () => {
    const files = baseFiles()
    files['packages/tokens/src/colors.css'] = files['packages/tokens/src/colors.css']!.replace(
      '--sloi-text-primary: var(--sloi-gray-1);',
      '--sloi-text-primary: var(--sloi-gray-1);\n  --sloi-orphan: red;'
    )
    const baseline = computeFoundationsBaseline(makeRepo(files))

    expect(baseline.colorTokens.darkOnly).toEqual(['--sloi-orphan'])
  })

  it('groups non-color tokens and sums the overall token count', () => {
    const baseline = computeFoundationsBaseline(makeRepo(baseFiles()))

    expect(baseline.nonColorTokens).toEqual({ total: 4, groups: { font: 1, radius: 1, space: 2 } })
    expect(baseline.tokensTotal).toBe(7)
  })

  it('checks that DTCG foundation leaves match the non-color CSS tokens', () => {
    const inSync = computeFoundationsBaseline(makeRepo(baseFiles()))
    expect(inSync.dtcg).toEqual({ groups: { font: 1, radius: 1, space: 2 }, matchesCss: true, missingInCss: [], missingInDtcg: [] })

    const files = baseFiles()
    files['packages/tokens/src/tokens.css'] = files['packages/tokens/src/tokens.css']!.replace(
      '--sloi-space-2: 0.5rem;',
      '--sloi-space-3: 1rem;'
    )
    const drifted = computeFoundationsBaseline(makeRepo(files))

    expect(drifted.dtcg.matchesCss).toBe(false)
    expect(drifted.dtcg.missingInCss).toEqual(['--sloi-space-2'])
    expect(drifted.dtcg.missingInDtcg).toEqual(['--sloi-space-3'])
  })

  it('does not embed absolute paths or timestamps, so the report is reproducible', () => {
    const root = makeRepo(baseFiles())
    const serialized = JSON.stringify(computeFoundationsBaseline(root))

    expect(serialized).not.toContain(root)
    expect(serialized).not.toMatch(/\d{4}-\d{2}-\d{2}T/)
  })
})

describe('baseline markdown block', () => {
  const markers = {
    start: '<!-- foundations-baseline:start -->',
    end: '<!-- foundations-baseline:end -->'
  }

  it('renders the same numbers that the baseline contains', () => {
    const block = renderBaselineMarkdownBlock(computeFoundationsBaseline(makeRepo(baseFiles())))

    expect(block).toContain(markers.start)
    expect(block).toContain(markers.end)
    expect(block).toContain('`7`')
    expect(block).toContain('`3`')
  })

  it('replaces only the content between the markers', () => {
    const doc = `before\n${markers.start}\nold\n${markers.end}\nafter\n`

    expect(replaceBaselineBlock(doc, `${markers.start}\nnew\n${markers.end}`)).toBe(
      `before\n${markers.start}\nnew\n${markers.end}\nafter\n`
    )
  })

  it('fails loudly when a document has no markers', () => {
    expect(() => replaceBaselineBlock('no markers here', 'x')).toThrow(/markers/i)
  })
})

describe('committed baseline', () => {
  it('matches the real repository sources (run `pnpm foundations:baseline` to refresh)', () => {
    const committed = JSON.parse(fs.readFileSync(path.join(repoRoot, 'reports/foundations/baseline.json'), 'utf8')) as unknown

    expect(committed).toEqual(JSON.parse(JSON.stringify(computeFoundationsBaseline(repoRoot))))
  })

  it('keeps governance documents in sync with the computed numbers', () => {
    const block = renderBaselineMarkdownBlock(computeFoundationsBaseline(repoRoot))

    for (const doc of [
      'docs/governance/iconography-color-token-policy.md',
      'docs/governance/iconography-color-token-one-pager.md',
      'docs/governance/icon-use-case-evidence.md'
    ]) {
      const content = fs.readFileSync(path.join(repoRoot, doc), 'utf8')

      expect(replaceBaselineBlock(content, block), `${doc} is out of date`).toBe(content)
    }
  })

  it('agrees with the adoption metrics on the total number of tokens', () => {
    expect(analyzeUiKit(repoRoot).metrics.tokens_total).toBe(computeFoundationsBaseline(repoRoot).tokensTotal)
  })

  it('has no icons duplicated across categories and no dark-only color tokens', () => {
    const baseline = computeFoundationsBaseline(repoRoot)

    expect(baseline.icons.duplicates).toEqual([])
    expect(baseline.colorTokens.darkOnly).toEqual([])
    expect(baseline.dtcg.matchesCss).toBe(true)
  })
})
