import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { buildAdoptionReport } from '../../scripts/adoption-metrics'
import { computeFoundationsBaseline } from '../../scripts/foundations-baseline'
import { BRAND_CATALOG_COUNT } from '../icon-catalog'

// ROADMAP I7: the token and icon budgets from docs/backlog/icons-and-tokens-plan.md are enforced here, so that
// growing the system past a budget is a visible decision (change the number and explain it in review), not drift.
// Everything is measured live from the sources, nothing is read from a committed report.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const baseline = computeFoundationsBaseline(repoRoot)

describe('token and icon budgets', () => {
  it('keeps semantic colors within 45-70', () => {
    expect(baseline.colorTokens.total).toBeGreaterThanOrEqual(45)
    expect(baseline.colorTokens.total).toBeLessThanOrEqual(70)
  })

  it('keeps all tokens, role scales included, within 80-140', () => {
    const all = baseline.tokensTotal + baseline.roleScales.total

    expect(all).toBeGreaterThanOrEqual(80)
    expect(all).toBeLessThanOrEqual(140)
  })

  it('pins the number of non-color tokens per DTCG group', () => {
    // A new token in a group is a design decision: update the number here together with docs/governance/token-budgets.md.
    expect(baseline.nonColorTokens.groups).toEqual({ font: 20, motion: 12, radius: 4, size: 3, space: 10, z: 3 })
    expect(baseline.dtcg.matchesCss).toBe(true)
  })

  it('keeps base icons under the 104 ceiling and brand marks under the 45 ceiling', () => {
    // Floors (90 base icons, 30 brands) are the target of the later stages, only the ceilings can be enforced today.
    expect(baseline.icons.total).toBeLessThanOrEqual(104)
    expect(BRAND_CATALOG_COUNT).toBeLessThanOrEqual(45)
  })

  it('uses at least 75% of the tokens in the UI and has no unknown overrides in consumers', () => {
    const report = buildAdoptionReport({
      uiKitRoot: repoRoot,
      consumers: ['consumers/sloi-pilot', 'consumers/sloi-analytics', 'consumers/sloi-operations'].map((name) =>
        path.join(repoRoot, name)
      )
    })
    const { tokens_total: total, tokens_used_in_ui: used } = report.metrics.uiKit

    expect(used / total).toBeGreaterThanOrEqual(0.75)
    expect(report.metrics.consumers.unknown_local_overrides).toEqual({})
  })
})
