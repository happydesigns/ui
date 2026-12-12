import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'
import { chromium } from 'playwright-core'

const origin = 'http://127.0.0.1'
const endpoints = ['/api/navigation.json', '/api/search.json']

async function checkStatusLink(page, mobile) {
  if (mobile)
    await page.getByRole('button', { name: 'Open menu' }).press('Enter')
  const link = page.getByRole('link', { name: mobile ? 'Service updates' : 'Service status' })
  await link.press('Enter')
  await page.waitForURL(url => url.pathname === '/status')
  await page.getByRole('heading', { name: 'Scheduled maintenance' }).waitFor()
  if (mobile)
    await link.waitFor({ state: 'hidden' })
  await page.getByRole('link', { name: 'Back home' }).press('Enter')
  await page.waitForURL(url => url.pathname === '/')
}

async function checkPage(browser, dir, viewport, content) {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce' })
  const publicDir = join(dir, '.output/public')
  const errors = []
  const requests = []
  page.setDefaultTimeout(15000)
  page.on('pageerror', error => errors.push(error.message))

  // Serve only the actual prerendered files, with both Nitro output conventions.
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url())
    const path = join(publicDir, url.pathname)
    if (url.origin === origin) {
      requests.push(url.pathname)
      const file = [join(path, 'index.html'), `${path}.html`, path].find(existsSync)
      if (file)
        return route.fulfill({ path: file })
    }
    errors.push(`Unexpected request: ${url}`)
    return route.abort()
  })

  await page.goto(origin, { waitUntil: 'networkidle' })
  assert.equal(requests.some(path => endpoints.includes(path)), false, 'Search indexes must load on demand')
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'Overflow on home')
  const dialog = page.getByRole('dialog')
  const input = dialog.locator('input:focus')
  const trigger = page.getByRole('button', { name: content ? 'Search articles' : 'Search pages', exact: true })
  await trigger.focus()
  await page.keyboard.press('Enter')
  await input.waitFor()
  if (content) {
    for (const title of ['First consumer article', 'Second consumer article'])
      await dialog.getByText(title, { exact: true }).first().waitFor()
  }
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  await page.waitForFunction(button => document.activeElement === button, await trigger.elementHandle())

  const searches = content
    ? [['First', 'First consumer article', '/articles/first', 'Rendered by the named article layout.']]
    : [
        ['Contact', 'Contact', '/contact', 'Contact page source'],
        ['Privacy', 'Privacy', '/privacy', 'Privacy page'],
        ['workshop', 'Open workshop', '/event', 'Report from the consumer'],
      ]
  for (const [term, label, path, text] of searches) {
    await page.keyboard.press('Control+k')
    await input.waitFor()
    await page.keyboard.type(term)
    await dialog.locator('[data-highlighted]').filter({ hasText: label }).first().waitFor()
    if (content)
      await dialog.getByText('Second consumer article', { exact: true }).first().waitFor({ state: 'hidden' })
    await page.keyboard.press('Enter')
    await page.waitForURL(url => url.pathname === path)
    await page.getByText(text, { exact: true }).first().waitFor()
    await dialog.waitFor({ state: 'hidden' })
    assert.equal(await page.locator('h1').count(), 1, `${path} should render one page heading`)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `Overflow on ${path}`)
  }
  if (!content)
    await checkStatusLink(page, viewport.width < 1024)
  assert.deepEqual(requests.filter(path => endpoints.includes(path)).sort(), content ? endpoints : [])
  assert.deepEqual(errors, [])
  await page.close()
}

export async function checkSearchInBrowser(base, content) {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
      process.stdout.write(`Chromium ${browser.version()} · keyboard search at ${viewport.width}px\n`)
      await checkPage(browser, base, viewport, false)
      await checkPage(browser, content, viewport, true)
    }
  }
  finally {
    await browser.close()
  }
}
