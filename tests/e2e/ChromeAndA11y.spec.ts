import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Global Chrome & Accessibility', () => {
  test('Keyboard focus reaches primary navigation and main landmark exists', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('main#main')).toBeVisible()
    await page.keyboard.press('Tab')
    const activeTag = await page.evaluate(() => document.activeElement?.tagName ?? null)
    expect(activeTag).toBe('A')
  })

  test('Desktop mega panel opens on hover/focus and closes on Escape', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')

    const servicesTrigger = page.locator('header#hd nav.nav .has:has(> a[href="/services"])')
    const servicesLink = servicesTrigger.locator('> a[href="/services"]')
    await expect(servicesLink).toBeVisible()

    // Test hover opens mega panel
    await servicesTrigger.hover()
    await page.waitForTimeout(250)
    const megaPanel = page.locator('#p-sv')
    await expect(megaPanel).toBeVisible()
    await expect(servicesLink).toHaveAttribute('aria-expanded', 'true')

    // Test Escape key closes panel
    await page.keyboard.press('Escape')
    await expect(megaPanel).toBeHidden()
    await expect(servicesLink).toHaveAttribute('aria-expanded', 'false')

    // Test ArrowDown key opens panel and moves focus inside
    await servicesLink.focus()
    await page.keyboard.press('ArrowDown')
    await expect(megaPanel).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(megaPanel).toBeHidden()
  })

  test('Mobile drawer opens, locks body scroll, expands sections, and closes on toggle', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    const menuToggle = page.locator('button#mb')
    await expect(menuToggle).toBeVisible()
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false')
    await menuToggle.click()

    const drawer = page.locator('#dr')
    await expect(drawer).toHaveClass(/\bopen\b/)
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'true')
    await expect(page.locator('body')).toHaveClass(/\block\b/)

    // Expand first accordion section inside drawer
    const firstSummary = drawer.locator('details > summary').first()
    await firstSummary.click()
    await expect(drawer.locator('details').first()).toHaveAttribute('open', '')

    // Toggle closes drawer and unlocks scroll
    await menuToggle.click()
    await expect(drawer).not.toHaveClass(/\bopen\b/)
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false')
    await expect(page.locator('body')).not.toHaveClass(/\block\b/)
  })

  const A11Y_PAGES = [
    { name: 'Home', path: '/' },
    { name: 'Service', path: '/services/road-construction-and-earthworks' },
    { name: 'Project', path: '/projects/the-black-perch-lounge' },
    { name: 'Equipment', path: '/equipment' },
    { name: 'Contact', path: '/contact' },
  ]

  for (const { name, path } of A11Y_PAGES) {
    test(`${name} page (${path}) has zero WCAG 2.2 AA violations`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(path)
      await page.waitForLoadState('domcontentloaded')

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()

      expect(accessibilityScanResults.violations).toEqual([])
    })
  }
})
