import { test, expect } from '@playwright/test'
import { projects } from '../src/data/projects'

test('home shows the name, every project and the contact links', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vincent Robles')
  await expect(page.locator('#work ol > li')).toHaveCount(projects.length)
  for (const p of projects) {
    await expect(page.getByRole('heading', { level: 3, name: p.title })).toBeVisible()
  }
  await expect(page.locator('#contact a[href*="linkedin.com/in/"]')).toHaveCount(1)
  await expect(page.locator('#contact a[href="https://github.com/rblvince"]')).toHaveCount(1)
})

const LIVE_DEMO_HOSTS = ['d27fclo86wvduf.cloudfront.net']

test('every outbound link is https and points to github, linkedin or a project live demo', async ({ page }) => {
  await page.goto('/')
  const hrefs = await page
    .locator('a[href^="http"]')
    .evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).href))

  expect(hrefs.length).toBeGreaterThan(0)
  for (const href of hrefs) {
    const url = new URL(href)
    expect(url.protocol).toBe('https:')
    expect(['github.com', 'www.linkedin.com', ...LIVE_DEMO_HOSTS]).toContain(url.hostname)
  }
})

test('every image has alt text and loads', async ({ page }) => {
  await page.goto('/')
  const images = page.locator('img')

  for (const img of await images.all()) {
    await expect(img).toHaveAttribute('alt', /.*/)
    await img.scrollIntoViewIfNeeded()
    await expect
      .poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0)
  }
})

test('nav anchors reach their sections', async ({ page }) => {
  await page.goto('/')
  for (const id of ['work', 'method', 'contact']) {
    await page.locator(`nav a[href="#${id}"]`).click()
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
})

for (const width of [320, 400, 768, 1440]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('no personal contact details beyond GitHub and LinkedIn', async ({ page }) => {
  await page.goto('/')
  const html = await page.content()
  expect(html).not.toMatch(/mailto:|tel:/i)
  expect(html).not.toMatch(/@gmail\.com/i)
})

test('the reel counter follows the scene in view', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const third = projects[2]
  await page.locator(`#${third.slug}`).scrollIntoViewIfNeeded()
  await expect(page.locator('[data-reel-current]')).toHaveText('03')
  await expect(page.locator('[data-reel-title]')).toHaveText(third.title)
  await expect(page.locator(`#${third.slug}`)).toHaveAttribute('data-lit', 'true')
})

test('the nav marks the section in view', async ({ page }) => {
  await page.goto('/')
  await page.locator('#method').scrollIntoViewIfNeeded()
  await expect(page.locator('nav a[href="#method"]')).toHaveAttribute('aria-current', 'true')
  await expect(page.locator('nav a[href="#work"]')).not.toHaveAttribute('aria-current', 'true')
})

test('reduced motion turns the projection effects off', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const running = await page.evaluate(() =>
    document.getAnimations().filter((a) => a.playState === 'running').length,
  )
  expect(running).toBe(0)
})

test('the reel counter leaves the last project once the credits roll', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await expect(page.locator('[data-reel-title]')).toHaveText('End credits')
})
