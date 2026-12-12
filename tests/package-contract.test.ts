import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import base from '../examples/base/package.json'
import content from '../examples/content/package.json'
import ui from '../package.json'

const guide = readFileSync(new URL('../docs/content/1.getting-started/6.compatibility.md', import.meta.url), 'utf8')

describe('public package contract', () => {
  it('documents every export and the exact versions used in both packed examples', () => {
    for (const entry of Object.keys(ui.exports)) {
      const specifier = entry.replace(/^\./, ui.name)
      expect(guide).toContain(`\`${specifier}\``)
    }
    for (const [name, range] of Object.entries({ ...ui.engines, ...ui.peerDependencies, '@nuxt/ui': ui.dependencies['@nuxt/ui'], 'zod': ui.dependencies.zod })) {
      expect(guide).toContain(`${name}@${range}`)
    }
    for (const app of [base, content]) {
      expect(app.packageManager).toBe(ui.packageManager)
      expect(guide).toContain(`\`${app.packageManager}\``)
      expect(app.dependencies['@happydesigns/ui']).toBe('file:./ui.tgz')
      for (const [name, version] of Object.entries({ ...app.dependencies, ...app.devDependencies })) {
        if (name !== ui.name)
          expect(guide).toContain(`\`${name}@${version}\``)
      }
    }
  })

  it('keeps the Content stack optional and makes the Content app own it', () => {
    const peers = ['@happydesigns/config-variants', '@nuxt/content', 'better-sqlite3', 'nuxt-studio'] as const
    for (const name of peers) {
      expect(ui.peerDependenciesMeta[name].optional).toBe(true)
      expect(ui.peerDependencies[name]).toBeDefined()
      expect(ui.devDependencies[name]).toBeDefined()
      expect(ui.dependencies).not.toHaveProperty(name)
      expect(base.dependencies).not.toHaveProperty(name)
      expect(content.dependencies[name]).toBeDefined()
    }
  })
})
