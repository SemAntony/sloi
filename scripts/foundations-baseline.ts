import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

// ROADMAP I1: one reproducible baseline for icons and design tokens. Everything is computed from the sources
// (icon-catalog.ts, palette.css, colors.css, tokens.css, DTCG foundation.json); documents only embed generated numbers.

const ICONS_PATH = 'src/shared/ui/icon/icon-catalog.ts'
const PALETTE_PATH = 'packages/tokens/src/palette.css'
const COLORS_PATH = 'packages/tokens/src/colors.css'
const TOKENS_PATH = 'packages/tokens/src/tokens.css'
const FOUNDATION_PATH = 'packages/tokens/source/foundation.json'

const BASELINE_OUT_PATH = 'reports/foundations/baseline.json'
const DOCS_WITH_BASELINE_BLOCK = [
  'docs/governance/iconography-color-token-policy.md',
  'docs/governance/iconography-color-token-one-pager.md',
  'docs/governance/icon-use-case-evidence.md'
]

const BLOCK_START = '<!-- foundations-baseline:start -->'
const BLOCK_END = '<!-- foundations-baseline:end -->'

const TOKEN_DECLARATION_PATTERN = /^\s*(--sloi-[a-z0-9-]+)\s*:/gm
const DARK_THEME_MARKER = "[data-theme='dark']"

export type FoundationsBaseline = {
  schemaVersion: '1.0'
  icons: { total: number; byCategory: Record<string, number>; duplicates: string[] }
  palette: {
    families: number
    shades: number
    primitiveTokens: number
    // ROADMAP I5: palette steps that semantic colors (colors.css) actually reference through var(), including color-mix.
    referencedSteps: number
    referencedFamilies: number
    unreferencedFamilies: string[]
  }
  colorTokens: { total: number; darkOverrides: number; darkOnly: string[] }
  // ROADMAP I6: role scales (--sloi-scale-accent-N / --sloi-scale-gray-N) are switchable by presets and are not semantic colors.
  roleScales: { total: number }
  nonColorTokens: { total: number; groups: Record<string, number> }
  tokensTotal: number
  dtcg: {
    groups: Record<string, number>
    matchesCss: boolean
    missingInCss: string[]
    missingInDtcg: string[]
  }
}

const readText = (root: string, relativePath: string) => fs.readFileSync(path.join(root, relativePath), 'utf8')

const sortedKeys = <T>(record: Record<string, T>) =>
  Object.fromEntries(Object.entries(record).sort(([left], [right]) => left.localeCompare(right)))

const extractDeclarations = (css: string) => {
  const names = new Set<string>()
  for (const match of css.matchAll(TOKEN_DECLARATION_PATTERN)) {
    names.add(match[1]!)
  }
  return names
}

const parseIcons = (source: string): FoundationsBaseline['icons'] => {
  const categoriesMatch = source.match(/ICON_CATALOG_CATEGORIES\s*=\s*\[([\s\S]*?)\]\s*as const/)
  if (!categoriesMatch) {
    throw new Error('ICON_CATALOG_CATEGORIES was not found in icon-catalog.ts')
  }

  // Declared categories keep their order and are reported even when empty.
  const byCategory: Record<string, number> = {}
  for (const match of categoriesMatch[1]!.matchAll(/'([^']+)'/g)) {
    byCategory[match[1]!] = 0
  }

  const seen = new Set<string>()
  const duplicates = new Set<string>()

  for (const match of source.matchAll(/\bentry\(\s*'(Icon[A-Za-z0-9]+)'\s*,\s*'([^']+)'/g)) {
    const [, name, category] = match
    if (!(category! in byCategory)) {
      throw new Error(`Icon "${name}" uses the undeclared category "${category}" in icon-catalog.ts`)
    }

    byCategory[category!] = byCategory[category!]! + 1
    if (seen.has(name!)) {
      duplicates.add(name!)
    }
    seen.add(name!)
  }

  const total = Object.values(byCategory).reduce((sum, count) => sum + count, 0)
  return { total, byCategory, duplicates: [...duplicates].sort() }
}

const parsePalette = (paletteCss: string, colorCss: string): FoundationsBaseline['palette'] => {
  const families = new Set<string>()
  const shades = new Set<string>()
  const tokens = new Map<string, string>()

  for (const match of paletteCss.matchAll(/^\s*(--sloi-([a-z0-9-]+?)-(\d+))\s*:/gm)) {
    tokens.set(match[1]!, match[2]!)
    families.add(match[2]!)
    shades.add(match[3]!)
  }

  // Role scales (--sloi-scale-*) alias palette steps; count a step only when a semantic token uses it,
  // so the scale declarations themselves do not mark every step of the default families as referenced.
  const scaleDeclaration = /^\s*(--sloi-scale-[a-z0-9-]+)\s*:\s*var\(\s*(--sloi-[a-z0-9-]+)\s*\)\s*;/gm
  const scaleTarget = new Map<string, string>()
  for (const match of colorCss.matchAll(scaleDeclaration)) {
    scaleTarget.set(match[1]!, match[2]!)
  }

  const referenced = new Set<string>()
  for (const match of colorCss.replace(scaleDeclaration, '').matchAll(/var\(\s*(--sloi-[a-z0-9-]+)\s*\)/g)) {
    const token = scaleTarget.get(match[1]!) ?? match[1]!
    if (tokens.has(token)) {
      referenced.add(token)
    }
  }

  const referencedFamilies = new Set([...referenced].map((token) => tokens.get(token)!))
  const unreferencedFamilies = [...families]
    .filter((family) => !referencedFamilies.has(family))
    .map((family) => family.replace(/^palette-/, ''))
    .sort()

  return {
    families: families.size,
    shades: shades.size,
    primitiveTokens: tokens.size,
    referencedSteps: referenced.size,
    referencedFamilies: referencedFamilies.size,
    unreferencedFamilies
  }
}

const ROLE_SCALE_PREFIX = '--sloi-scale-'

const parseColorTokens = (css: string): FoundationsBaseline['colorTokens'] => {
  const darkStart = css.indexOf(DARK_THEME_MARKER)
  const lightCss = darkStart === -1 ? css : css.slice(0, darkStart)
  const darkCss = darkStart === -1 ? '' : css.slice(darkStart)

  const withoutScales = (names: Set<string>) => new Set([...names].filter((name) => !name.startsWith(ROLE_SCALE_PREFIX)))
  const light = withoutScales(extractDeclarations(lightCss))
  const dark = withoutScales(extractDeclarations(darkCss))
  const darkOnly = [...dark].filter((name) => !light.has(name)).sort()

  return { total: new Set([...light, ...dark]).size, darkOverrides: dark.size, darkOnly }
}

const groupByFirstSegment = (names: Iterable<string>) => {
  const groups: Record<string, number> = {}
  for (const name of names) {
    const group = name.replace(/^--sloi-/, '').split('-')[0]!
    groups[group] = (groups[group] ?? 0) + 1
  }
  return sortedKeys(groups)
}

const collectDtcgLeaves = (node: unknown, trail: string[], leaves: string[]) => {
  if (!node || typeof node !== 'object') {
    return
  }

  if ('$value' in node) {
    leaves.push(`--sloi-${trail.join('-')}`)
    return
  }

  for (const [key, child] of Object.entries(node)) {
    collectDtcgLeaves(child, [...trail, key], leaves)
  }
}

const parseDtcg = (foundation: Record<string, unknown>, nonColorNames: Set<string>): FoundationsBaseline['dtcg'] => {
  const groups: Record<string, number> = {}
  const allLeaves = new Set<string>()

  for (const [group, node] of Object.entries(foundation)) {
    const leaves: string[] = []
    collectDtcgLeaves(node, [group], leaves)
    groups[group] = leaves.length
    for (const leaf of leaves) {
      allLeaves.add(leaf)
    }
  }

  const missingInCss = [...allLeaves].filter((name) => !nonColorNames.has(name)).sort()
  const missingInDtcg = [...nonColorNames].filter((name) => !allLeaves.has(name)).sort()

  return {
    groups: sortedKeys(groups),
    matchesCss: missingInCss.length === 0 && missingInDtcg.length === 0,
    missingInCss,
    missingInDtcg
  }
}

export function computeFoundationsBaseline(root: string): FoundationsBaseline {
  const colorCss = readText(root, COLORS_PATH)
  const colorNames = extractDeclarations(colorCss)
  const nonColorNames = extractDeclarations(readText(root, TOKENS_PATH))
  const foundation = JSON.parse(readText(root, FOUNDATION_PATH)) as Record<string, unknown>

  return {
    schemaVersion: '1.0',
    icons: parseIcons(readText(root, ICONS_PATH)),
    palette: parsePalette(readText(root, PALETTE_PATH), colorCss),
    colorTokens: parseColorTokens(colorCss),
    roleScales: { total: [...colorNames].filter((name) => name.startsWith(ROLE_SCALE_PREFIX)).length },
    nonColorTokens: { total: nonColorNames.size, groups: groupByFirstSegment(nonColorNames) },
    tokensTotal: new Set([...colorNames].filter((name) => !name.startsWith(ROLE_SCALE_PREFIX)).concat([...nonColorNames])).size,
    dtcg: parseDtcg(foundation, nonColorNames)
  }
}

const formatGroups = (groups: Record<string, number>) =>
  Object.entries(groups)
    .map(([name, count]) => `${name} \`${count}\``)
    .join(', ')

export function renderBaselineMarkdownBlock(baseline: FoundationsBaseline): string {
  return [
    BLOCK_START,
    `1. Palette: \`${baseline.palette.families}\` families x \`${baseline.palette.shades}\` shades (\`${baseline.palette.primitiveTokens}\` primitive tokens); semantic colors reference \`${baseline.palette.referencedSteps}\` steps in \`${baseline.palette.referencedFamilies}\` families.`,
    `2. Color tokens (\`${COLORS_PATH}\`): \`${baseline.colorTokens.total}\` unique semantic tokens, dark theme overrides: \`${baseline.colorTokens.darkOverrides}\`.`,
    `3. Non-color tokens (\`${TOKENS_PATH}\`): \`${baseline.nonColorTokens.total}\` (${formatGroups(baseline.nonColorTokens.groups)}).`,
    `4. All unique tokens: \`${baseline.tokensTotal}\`, plus \`${baseline.roleScales.total}\` role scale tokens \`--sloi-scale-*\` (a layer between palette and semantic tokens, counted separately).`,
    `5. Curated icons (\`${ICONS_PATH}\`): \`${baseline.icons.total}\` (${formatGroups(baseline.icons.byCategory)}).`,
    '',
    'Блок сгенерирован командой `pnpm foundations:baseline`, вручную не править.',
    BLOCK_END
  ].join('\n')
}

export function replaceBaselineBlock(document: string, block: string): string {
  const start = document.indexOf(BLOCK_START)
  const end = document.indexOf(BLOCK_END)
  if (start === -1 || end === -1 || end < start) {
    throw new Error(`Baseline block markers (${BLOCK_START} ... ${BLOCK_END}) were not found in the document`)
  }

  return document.slice(0, start) + block + document.slice(end + BLOCK_END.length)
}

export type RunCliResult = { stale: string[]; written: string[] }

export function runCli(args = process.argv.slice(2), cwd = process.cwd()): RunCliResult {
  const mode = args.includes('--write') ? 'write' : args.includes('--check') ? 'check' : 'print'
  const baseline = computeFoundationsBaseline(cwd)
  const serialized = `${JSON.stringify(baseline, null, 2)}\n`
  const block = renderBaselineMarkdownBlock(baseline)
  const result: RunCliResult = { stale: [], written: [] }

  if (mode === 'print') {
    process.stdout.write(serialized)
    return result
  }

  const targets: Array<{ file: string; next: string }> = [{ file: BASELINE_OUT_PATH, next: serialized }]
  for (const doc of DOCS_WITH_BASELINE_BLOCK) {
    targets.push({ file: doc, next: replaceBaselineBlock(readText(cwd, doc), block) })
  }

  for (const { file, next } of targets) {
    const absolute = path.join(cwd, file)
    const current = fs.existsSync(absolute) ? fs.readFileSync(absolute, 'utf8') : null
    if (current === next) {
      continue
    }

    if (mode === 'check') {
      result.stale.push(file)
    } else {
      fs.mkdirSync(path.dirname(absolute), { recursive: true })
      fs.writeFileSync(absolute, next, 'utf8')
      result.written.push(file)
    }
  }

  return result
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const result = runCli()
    if (result.stale.length > 0) {
      console.error(`Foundations baseline is out of date: ${result.stale.join(', ')}. Run "pnpm foundations:baseline".`)
      process.exitCode = 1
    } else if (result.written.length > 0) {
      console.info(`Foundations baseline updated: ${result.written.join(', ')}`)
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  }
}
