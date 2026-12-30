import { defineNitroPlugin } from 'nitropack/runtime'

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('agent-discovery:document', async (event, page) => {
    // Docus gives us a copy of the Markdown tree. Leave the rendered Vue table alone.
    const nodes: unknown[] = page.body.value
    for (const [index, node] of nodes.entries()) {
      if (!Array.isArray(node) || node[0] !== 'ui-component-props')
        continue

      const attrs = node[1]
      const name = attrs?.name
      if (typeof name !== 'string' || !/^H[A-Z]\w*$/.test(name) || Object.keys(attrs).length !== 1)
        continue

      const { meta } = await event.$fetch(`/api/ui-reference/components/${name}.json`)
      if (!meta)
        throw new Error(`Missing component reference for ${name}`)

      const props = meta.props.map(prop => [
        'li',
        {},
        ['code', {}, `${prop.name}${prop.required ? '' : '?'}: ${prop.type}`],
      ])
      nodes[index] = props.length
        ? ['ul', {}, ...props]
        : ['p', {}, 'This component has no documented public props.']
    }
  })
})
