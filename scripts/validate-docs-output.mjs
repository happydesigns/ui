import { readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = resolve(rootDir, 'docs/.output/public')

const routes = [
  '',
  'getting-started',
  'concepts',
  'content',
  'components',
  'composables',
  'configuration',
  'ai',
  'getting-started/installation',
  'getting-started/upgrade-notes',
  'configuration/app-config',
  'components/footer/footer-columns',
  'components/traits/copy-button',
  'components/traits/surround',
  'components/traits/separator',
  'components/traits/separator-buttons',
]

async function readRoute(route) {
  const candidates = [
    resolve(publicDir, `${route}.html`),
    resolve(publicDir, route, 'index.html'),
  ]

  for (const candidate of candidates) {
    try {
      return await readFile(candidate, 'utf8')
    }
    catch (error) {
      if (error.code !== 'ENOENT')
        throw error
    }
  }

  throw new Error(`Generated documentation route is missing: /${route}`)
}

function visibleMainText(html, route) {
  const mainStart = html.indexOf('<main')
  const contentStart = html.indexOf('>', mainStart) + 1
  const mainEnd = html.indexOf('</main>', contentStart)

  if (mainStart < 0 || contentStart === 0 || mainEnd < 0)
    throw new Error(`Generated documentation route has no main landmark: /${route}`)

  return html
    .slice(contentStart, mainEnd)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[^;]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

for (const route of routes) {
  const html = await readRoute(route)
  const text = visibleMainText(html, route)

  if (text.length < 40)
    throw new Error(`Generated documentation route has an empty main section: /${route}`)
}

const landingHtml = await readRoute('')

if (!landingHtml.includes('href="/getting-started"'))
  throw new Error('The landing page does not link to /getting-started.')

if (landingHtml.includes('<DocsLandingHero') || landingHtml.includes('<UPageCta'))
  throw new Error('A landing-page component was emitted as an unresolved custom element.')

async function readReference(route) {
  const contents = await readFile(resolve(publicDir, `api/ui-reference/${route}.json`), 'utf8')
  if (contents.charCodeAt(0) === 0xFEFF)
    throw new Error(`Generated reference ${route} contains a UTF-8 BOM.`)

  return JSON.parse(contents)
}

const component = await readReference('components/HFooterColumns')
if (component.name !== 'HFooterColumns' || !component.meta?.props.some(prop => prop.name === 'lgCols')
  || component.source?.path !== 'app/components/footer/FooterColumns.vue') {
  throw new Error('The component reference endpoint did not resolve its dynamic route parameter.')
}

const footerRoute = 'components/footer/footer-columns'
const footerText = visibleMainText(await readRoute(footerRoute), footerRoute)
const markdown = await readFile(resolve(publicDir, `raw/${footerRoute}.md`), 'utf8')
const full = await readFile(resolve(publicDir, 'llms-full.txt'), 'utf8')

for (const { name, type, required } of component.meta.props) {
  const signature = `${name}${required ? '' : '?'}: ${type}`
  if (!footerText.includes(name) || !markdown.includes(signature) || !full.includes(signature))
    throw new Error(`Missing HFooterColumns prop in HTML, raw Markdown or llms-full.txt: ${signature}`)
}

const contentComponent = await readReference('components/HArticlePage')
if (!contentComponent.meta?.props.some(prop => prop.name === 'collection')
  || contentComponent.source?.path !== 'content/app/components/article/ArticlePage.vue') {
  throw new Error('The component reference did not resolve a component from the Content layer.')
}

const studioComponent = await readReference('components/HStudioLoginButton')
if (studioComponent.source?.path !== 'content/app/components/studio/StudioLoginButton.client.vue') {
  throw new Error('The component reference did not resolve the client-only Studio component.')
}

const example = await readReference('examples/footer-columns-basic')
if (example.name !== 'FooterColumnsBasic' || !example.code.includes('<HFooterColumns')
  || example.source?.path !== 'docs/app/components/content/examples/FooterColumnsBasic.vue') {
  throw new Error('The example reference endpoint did not resolve its dynamic route parameter.')
}

const collections = await readReference('collections')
for (const name of ['content', 'article', 'event', 'user']) {
  if (!collections.collections?.some(profile => profile.name === name && profile.variants.includes(name)))
    throw new Error(`The collections reference is missing the ${name} schema profile.`)
}

const variants = await readReference('variants')
const article = variants.variants?.find(variant => variant.name === 'article')
const event = variants.variants?.find(variant => variant.name === 'event')
if (!article?.extends.includes('authors') || !event?.extends.includes('location') || !event.hasRuntimeConfig) {
  throw new Error('The variants reference must include article and event with their inherited features and defaults.')
}

console.log(`Validated ${routes.length} generated documentation routes and 6 reference endpoints.`)
