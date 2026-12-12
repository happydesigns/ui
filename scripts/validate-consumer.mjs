import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFile, cp, mkdir, mkdtemp, readdir, readFile, realpath, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve, sep } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

import { checkSearchInBrowser } from '../tests/consumer/search.mjs'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const temporaryDirectory = resolve(tmpdir())
const tempRoot = await mkdtemp(join(temporaryDirectory, 'happydesigns-ui-consumer-'))
const contentDir = join(tempRoot, 'content')
const baseDir = join(tempRoot, 'base')
const studioDir = join(tempRoot, 'studio')
const contentPeers = ['@nuxt/content', '@happydesigns/config-variants', 'better-sqlite3', 'nuxt-studio']
const packDir = join(tempRoot, 'package')
const isWindows = process.platform === 'win32'

function runPnpm(args, cwd) {
  console.log(`[${basename(cwd)}] pnpm ${args.join(' ')}`)
  const command = isWindows ? (process.env.ComSpec ?? 'cmd.exe') : 'pnpm'
  const commandArgs = isWindows
    ? ['/d', '/s', '/c', `pnpm.cmd ${args.map(argument => /\s/.test(argument) ? `"${argument.replaceAll('"', '""')}"` : argument).join(' ')}`]
    : args
  const result = spawnSync(command, commandArgs, {
    cwd,
    encoding: 'utf8',
    env: {
      ...process.env,
      CI: '1',
      FORCE_COLOR: '0',
      NO_COLOR: '1',
      NODE_PATH: '',
    },
  })

  if (result.error)
    throw new Error(`Could not start pnpm ${args.join(' ')}.`, { cause: result.error })

  const output = `${result.stdout ?? ''}\n${result.stderr ?? ''}`
  if (result.status !== 0) {
    process.stderr.write(output)
    throw new Error(`pnpm ${args.join(' ')} failed with exit code ${result.status}`)
  }

  return output
}

async function readPage(dir, route) {
  const html = await readFile(join(dir, '.output/public', route), 'utf8')
  if (html.match(/<h1\b/g)?.length !== 1)
    throw new Error(`Expected one main heading in ${basename(dir)}/${route}.`)
  return html
}

async function checkStyles(dir, selectors) {
  const assets = join(dir, '.output/public/_nuxt')
  const files = await readdir(assets, { recursive: true })
  const styles = await Promise.all(files.filter(path => path.endsWith('.css')).map(path => readFile(join(assets, path), 'utf8')))
  for (const selector of selectors) {
    if (!styles.some(css => css.includes(selector)))
      throw new Error(`${basename(dir)} is missing shared styles for ${selector}.`)
  }
}

const examples = join(rootDir, 'examples')
const updateLocks = process.argv.includes('--update-lockfiles')
const keep = process.argv.includes('--keep')

// Only the local build changes with every edit and version bump. Let pnpm
// compute its metadata and reject any other change to the committed graph.
function dependencyGraph(lock) {
  return lock.replaceAll('\r\n', '\n').replace(/ {4}resolution: \{integrity: sha512-[\w+/=]+, tarball: file:ui\.tgz\}\n {4}version: [^\n]+/, '')
}

async function prepareProject(name, tarballPath, policy) {
  const source = name === 'studio' ? join(rootDir, 'tests/consumer/studio') : join(examples, name)
  const project = join(tempRoot, name)
  const manifest = join(examples, name === 'studio' ? 'content' : name)
  await cp(source, project, {
    recursive: true,
    filter: path => !basename(path).startsWith('.') && basename(path) !== 'node_modules',
  })
  if (name === 'studio') {
    for (const file of ['package.json', 'pnpm-lock.yaml'])
      await copyFile(join(manifest, file), join(project, file))
  }

  await copyFile(tarballPath, join(project, 'ui.tgz'))
  await writeFile(join(project, 'pnpm-workspace.yaml'), policy)
  const lockPath = join(project, 'pnpm-lock.yaml')
  const locked = updateLocks ? '' : await readFile(lockPath, 'utf8')
  const hash = createHash('sha512').update(await readFile(tarballPath)).digest('base64')
  if (updateLocks || !locked.includes(`integrity: sha512-${hash}, tarball: file:ui.tgz`)) {
    runPnpm(['install', '--lockfile-only', '--ignore-scripts', '--no-frozen-lockfile'], project)
    if (updateLocks) {
      await copyFile(lockPath, join(manifest, 'pnpm-lock.yaml'))
      return
    }
    if (dependencyGraph(locked) !== dependencyGraph(await readFile(lockPath, 'utf8')))
      throw new Error(`${name} dependencies changed. Run pnpm consumer:check --update-lockfiles and review the diff.`)
  }

  runPnpm(['install', '--frozen-lockfile'], project)
  const modules = join(project, 'node_modules')
  const store = await realpath(join(modules, '.pnpm'))
  const installed = await realpath(join(modules, '@happydesigns/ui'))
  if (!installed.startsWith(store + sep))
    throw new Error(`${name} did not install the packed layer inside its isolated store.`)
  const resolveFromHost = createRequire(join(project, 'package.json')).resolve
  const resolveFromLayer = createRequire(join(installed, 'package.json')).resolve
  const ui = JSON.parse(await readFile(join(installed, 'package.json'), 'utf8'))
  for (const [entry, target] of Object.entries(ui.exports)) {
    const specifier = entry.replace(/^\./, ui.name)
    if (resolveFromHost(specifier) !== resolve(installed, target))
      throw new Error(`${specifier} must resolve inside the installed tarball.`)
  }

  const packages = await readdir(store)
  const { dependencies } = JSON.parse(await readFile(join(project, 'package.json'), 'utf8'))
  for (const peer of contentPeers) {
    const found = packages.some(entry => entry.startsWith(`${peer.replace('/', '+')}@`))
    const direct = Object.hasOwn(dependencies, peer)
    if (name === 'base') {
      // A parent node_modules directory must not mask undeclared dependencies.
      for (const resolvePeer of [resolveFromHost, resolveFromLayer])
        assert.throws(() => resolvePeer(peer), { code: 'MODULE_NOT_FOUND' }, `Base can resolve ${peer} from outside its install.`)
    }
    if (found !== (name !== 'base') || found !== direct)
      throw new Error(`${name} expects ${peer} to be ${name === 'base' ? 'absent' : 'installed directly'} (direct: ${direct}, installed: ${found}).`)
  }
}

async function checkSearch(dir, enabled) {
  for (const endpoint of ['navigation', 'search']) {
    const contents = await readFile(join(dir, '.output/public/api', `${endpoint}.json`), 'utf8')
    if (contents.charCodeAt(0) === 0xFEFF)
      throw new Error(`Generated ${endpoint}.json contains a UTF-8 BOM.`)
    const data = JSON.parse(contents)
    if (!Array.isArray(data) || (enabled ? !data.length : data.length))
      throw new Error(`Unexpected ${endpoint}.json in ${basename(dir)}.`)
    if (enabled) {
      const paths = endpoint === 'search'
        ? data.map(item => item.id.split('#')[0])
        : data.flatMap(item => item.children ?? [item]).map(item => item.path)
      assert.deepEqual([...new Set(paths)].sort(), ['/articles/first', '/articles/second'], `Unexpected pages in ${endpoint}.json`)
      assert.doesNotMatch(contents, /Unlisted fixture|Draft marker|\/articles\/private/)
    }
  }
}

async function validate(tarballPath) {
  // Share the repository's supply-chain policy, never a workspace or node_modules.
  const installPolicy = await readFile(join(rootDir, 'pnpm-workspace.yaml'), 'utf8')
  const isolated = `${installPolicy.replace(/packages:\r?\n(?:[ \t][^\r\n]*\r?\n)+/, 'packages:\n  - .\n')}\nnodeLinker: isolated\nhoist: false\n`
  const contentPolicy = isolated + await readFile(join(examples, 'content/package-extensions.yaml'), 'utf8')

  await prepareProject('base', tarballPath, isolated)
  await prepareProject('content', tarballPath, contentPolicy)
  if (updateLocks)
    return
  await prepareProject('studio', tarballPath, contentPolicy)

  console.log('Checking Studio opt-in without app.articleCollections…')
  runPnpm(['exec', 'nuxt', 'typecheck'], studioDir)
  const studioRoutes = await readFile(join(studioDir, '.nuxt/server-routes.d.ts'), 'utf8')
  if (!studioRoutes.includes('/__nuxt_studio/auth/session'))
    throw new Error('The Studio opt-in must register its session route.')
  runPnpm(['exec', 'nuxt', 'generate'], studioDir)
  await checkSearch(studioDir, false)
  console.log('Checking the Content layer with typed app.articleCollections…')
  const prepareOutput = runPnpm(['exec', 'nuxt', 'prepare'], contentDir)
  const defaultRoutes = await readFile(join(contentDir, '.nuxt/server-routes.d.ts'), 'utf8')
  if (defaultRoutes.includes('/__nuxt_studio/'))
    throw new Error('Studio must remain disabled by default.')
  runPnpm(['exec', 'nuxt', 'prepare'], baseDir)
  const typecheckOutput = runPnpm(['exec', 'nuxt', 'typecheck'], contentDir)
  runPnpm(['exec', 'nuxt', 'typecheck'], baseDir)
  const baseOutput = runPnpm(['exec', 'nuxt', 'generate'], baseDir)
  if (/Failed to resolve component|Unknown custom element/i.test(baseOutput))
    throw new Error('The packed base consumer reported an unresolved Vue component.')
  const baseFiles = await readdir(join(baseDir, '.nuxt'))
  if (baseFiles.includes('content') || baseFiles.includes('mdc-highlighter.mjs'))
    throw new Error('The base layer must not initialize Nuxt Content or its highlighter.')
  if (baseFiles.includes('variants-runtime.mjs') || baseFiles.includes('variants-graph.mjs'))
    throw new Error('The base layer must not initialize Config Variants.')
  const baseImports = await readFile(join(baseDir, '.nuxt/imports.d.ts'), 'utf8')
  if (/\buse(?:Variant|CategoryBadge)\b/.test(baseImports))
    throw new Error('The base layer registered Content variant composables.')
  if (!/\buseLayoutOptions\b/.test(baseImports) || /\bresolveLayoutOptions\b/.test(baseImports))
    throw new Error('The base layer must auto-import the layout composable and keep its resolver internal.')
  const baseHtml = await readPage(baseDir, 'index.html')
  if (!baseHtml.includes('Base layer consumer'))
    throw new Error('The base layer did not render independently of Nuxt Content.')
  for (const text of ['Body from the consuming app', 'href="#packed-section"', 'Packed blog contents', 'Copy packed article URL', 'Packed category badge', 'Fixture author', 'Back to privacy', 'href="/contact#source"', 'Next packed article']) {
    if (!baseHtml.includes(text))
      throw new Error(`The packed article layout did not render: ${text}`)
  }
  if (!baseHtml.includes('aria-label="Search pages"') || /<HSiteSearch|<UContentSearchButton/i.test(baseHtml))
    throw new Error('The packed base consumer did not resolve its native search components.')
  if (!baseHtml.includes('Example site') || !baseHtml.includes('href="/status"'))
    throw new Error('The header or footer did not render the host navigation.')
  await checkStyles(baseDir, ['.footer-cols-root'])
  const status = await readPage(baseDir, 'status/index.html')
  for (const text of ['id="main-content"', 'Scheduled maintenance', 'Back home', 'Updates from the host app']) {
    if (!status.includes(text))
      throw new Error(`The maintenance page did not render: ${text}`)
  }
  const privacyHtml = await readPage(baseDir, 'privacy/index.html')
  if (privacyHtml.includes('Packed article contents') || privacyHtml.includes('Copy packed article URL'))
    throw new Error('The packed article layout rendered an empty TOC or a disabled action.')
  const contactHtml = await readPage(baseDir, 'contact/index.html')
  if (!contactHtml.includes('aria-label="Custom contents"'))
    throw new Error('The packed blog layout did not forward a TOC slot with a local override.')
  if (!contactHtml.includes('Copy URL') || contactHtml.includes('Copy packed article URL'))
    throw new Error('Re-enabling Copy URL after a reset did not restore the built-in label.')
  const eventHtml = await readPage(baseDir, 'event/index.html')
  if (!eventHtml.includes('>Event reports</h2>') || !eventHtml.includes('Back to this event'))
    throw new Error('The consumer event layout did not render its App Config heading and page-specific back label.')

  const generateOutput = runPnpm(['exec', 'nuxt', 'generate'], contentDir)
  const output = `${prepareOutput}\n${typecheckOutput}\n${generateOutput}`

  if (/Failed to resolve component|Unknown custom element/i.test(output))
    throw new Error('The packed consumer reported an unresolved Vue component.')

  const html = await readPage(contentDir, 'index.html')
  if (!html.includes('data-test="consumer-badge">Consumer category</p>'))
    throw new Error('The Content consumer did not expose its configured category badge composable.')
  if (!html.includes('data-test="typed-badge">Typed category</p>'))
    throw new Error('The typed collection badge did not override its legacy setting.')
  if (!html.includes('data-test="workshop">All workshops · 12</p>'))
    throw new Error('The app variant must inherit the event defaults and preserve its override.')
  const actions = html.split('<section data-test="actions">')[1]?.split('</section>')[0]
  if (!actions?.includes('href="/packed"') || !actions.includes('href="/supplied"') || actions.includes('role="separator"'))
    throw new Error('Packed separator actions must render as links outside semantic separators.')
  const github = html.split('<section data-test="github">')[1]?.split('</section>')[0]
  if (!github?.includes('https://github.com/example/site/edit/docs/pages/guide.yaml') || !github.includes('https://github.com/example/site/issues/new'))
    throw new Error('The packed separator must resolve the configured GitHub actions.')
  const unavailable = html.split('<section data-test="unavailable">')[1]?.split('</section>')[0]
  if (!unavailable?.includes('role="separator"') || unavailable.includes('<a '))
    throw new Error('Without a resolved action the packed separator must remain a plain separator.')
  const footer = html.split('<footer data-test="footer">')[1]?.split('</footer>')[0]
  if (!footer?.includes('xl:grid-cols-2') || !footer.includes('Visit packed page') || !footer.includes('href="/packed"'))
    throw new Error('The packed footer did not render the consumer navigation and theme override.')
  const renderedPage = html.includes('Packed consumer fixture')
  const renderedSnippet = footer.includes('Rendered through the installed package.')
  const contentHtml = await readPage(contentDir, 'packed.html')
  const renderedContentPage = contentHtml.includes('Rendered through the shared content page.')
  const suppliedHtml = await readPage(contentDir, 'supplied.html')
  const reusedContentPage = suppliedHtml.includes('Rendered through the shared content page.')
  if (!renderedPage || !renderedSnippet || !renderedContentPage || !reusedContentPage)
    throw new Error(`Packed consumer render mismatch (page: ${renderedPage}, snippet: ${renderedSnippet}, content page: ${renderedContentPage}, supplied page: ${reusedContentPage}).`)

  const articlesHtml = await readPage(contentDir, 'articles.html')
  const firstIndex = articlesHtml.indexOf('First consumer article')
  const secondIndex = articlesHtml.indexOf('Second consumer article')
  if (secondIndex === -1 || firstIndex <= secondIndex)
    throw new Error('Typed collection sorting did not take precedence over the legacy collection sort.')
  for (const value of ['All packed articles', 'Consumer category', 'tracking-wide', 'Typed category', 'data-test="explicit-list-sort">First consumer article</p>']) {
    if (!articlesHtml.includes(value))
      throw new Error(`The packed article list did not render: ${value}`)
  }
  if (articlesHtml.includes('Legacy open category'))
    throw new Error('The packed article list rendered a badge that was replaced by a typed collection option.')
  if (articlesHtml.includes('Unlisted fixture') || articlesHtml.includes('/articles/private'))
    throw new Error('A draft was exposed in the published article list.')
  const firstArticleHtml = await readPage(contentDir, 'articles/first.html')
  for (const text of ['First consumer article', 'Rendered by the named article layout.', 'Copy collection article', 'Collection article contents', 'href="/articles/second"']) {
    if (!firstArticleHtml.includes(text))
      throw new Error(`The named article layout did not render: ${text}`)
  }
  if (firstArticleHtml.includes('Base copy label'))
    throw new Error('The named article layout rendered the base copy action instead of its collection action.')
  const secondArticleHtml = await readPage(contentDir, 'articles/second.html')
  if (!secondArticleHtml.includes('Second consumer details') || secondArticleHtml.includes('Collection article contents'))
    throw new Error('The named article layout did not honor the document TOC setting.')

  const configuredArticleHtml = await readPage(contentDir, 'configured-articles/first.html')
  for (const text of ['Typed layout article', 'Sample category', 'Configured articles', 'Typed copy action', 'Rendered without a collection entry']) {
    if (!configuredArticleHtml.includes(text))
      throw new Error(`The typed article layout did not render: ${text}`)
  }
  if (configuredArticleHtml.includes('Copy collection article') || configuredArticleHtml.includes('Base copy label'))
    throw new Error('The typed article layout used the wrong copy action.')

  await checkSearch(contentDir, true)
  await checkStyles(contentDir, ['.footer-cols-root', '.h-content'])
  await checkSearchInBrowser(baseDir, contentDir)
  console.log(`Validated packed consumer from ${basename(tarballPath)}.`)
}

try {
  await mkdir(packDir, { recursive: true })
  runPnpm(['pack', '--pack-destination', packDir], rootDir)

  const packedFiles = (await readdir(packDir)).filter(file => file.endsWith('.tgz'))
  if (packedFiles.length !== 1)
    throw new Error(`Expected one packed tarball, found ${packedFiles.length}.`)

  const tarballPath = join(packDir, packedFiles[0])
  const sha = createHash('sha256').update(await readFile(tarballPath)).digest('hex')
  console.log(`${basename(tarballPath)} SHA-256 ${sha}`)
  await validate(tarballPath)
}
finally {
  if (keep)
    console.log(`Kept isolated projects at ${tempRoot}`)
  else if (dirname(tempRoot) === temporaryDirectory && basename(tempRoot).startsWith('happydesigns-ui-consumer-'))
    await rm(tempRoot, { recursive: true, force: true })
}
