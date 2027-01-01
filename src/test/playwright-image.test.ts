import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// ROADMAP D33b: Linux screenshots are generated in the official Playwright image, so the image tag used by the CI job
// must match the installed @playwright/test, otherwise the browser build (and every snapshot) silently drifts.
describe('visual regression CI image', () => {
  const root = process.cwd()
  const workflow = readFileSync(join(root, '.github/workflows/quality-gate.yml'), 'utf8')
  const installed = (JSON.parse(readFileSync(join(root, 'node_modules/@playwright/test/package.json'), 'utf8')) as { version: string }).version

  it('uses the Playwright image whose tag equals the installed @playwright/test version', () => {
    const tags = [...workflow.matchAll(/mcr\.microsoft\.com\/playwright:v([\d.]+)-/g)].map((match) => match[1])

    expect(tags.length).toBeGreaterThan(0)
    expect(new Set(tags)).toEqual(new Set([installed]))
  })

  it('documents the same image tag in visual/README.md', () => {
    const readme = readFileSync(join(root, 'visual/README.md'), 'utf8')

    expect(readme).toContain(`mcr.microsoft.com/playwright:v${installed}-noble`)
  })
})
