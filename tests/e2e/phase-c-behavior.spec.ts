import { test, expect } from '@playwright/test'
import path from 'path'
import fs from 'fs'

const SCREENSHOT_DIR = path.resolve(process.cwd(), 'docs/screenshots/phase-c')
const ARTIFACT_DIR = process.env.ARTIFACT_DIR || path.resolve(process.cwd(), 'docs/screenshots/artifacts/phase-c')

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true })
fs.mkdirSync(ARTIFACT_DIR, { recursive: true })

async function saveScreenshot(pageOrLocator: any, filename: string) {
  const p1 = path.join(SCREENSHOT_DIR, filename)
  const p2 = path.join(ARTIFACT_DIR, filename)
  const buf = await pageOrLocator.screenshot()
  fs.writeFileSync(p1, buf)
  fs.writeFileSync(p2, buf)
}

test.describe('Phase C: Homepage Section Order', () => {
  test('Pinned statement section is omitted before Services on live homepage', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    await expect(page.locator('.intent')).toBeVisible()
    await expect(page.locator('section.stmt')).toHaveCount(0)
    await expect(page.locator('#services')).toBeVisible()
  })
})

test.describe('Phase C: Project Filter Chips (JS Enabled)', () => {
  test('Filter chips toggle, hide/show cards, and update live announcement on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const pgridSection = page.locator('section[aria-labelledby="pj-h"]')
    await pgridSection.scrollIntoViewIfNeeded()
    await page.waitForTimeout(200)

    const allChip = page.locator('.chip[data-f="all"]')
    const roadsChip = page.locator('.chip[data-f="roads"]')
    const buildChip = page.locator('.chip[data-f="build"]')
    const hospChip = page.locator('.chip[data-f="hosp"]')
    const intChip = page.locator('.chip[data-f="int"]')
    const pcount = page.locator('#pcount')

    // Initial state: all cards visible
    await expect(allChip).toHaveAttribute('aria-pressed', 'true')
    await expect(roadsChip).toHaveAttribute('aria-pressed', 'false')

    const cards = page.locator('#pgrid .card')
    const cardCount = await cards.count()
    expect(cardCount).toBeGreaterThanOrEqual(3)
    for (let i = 0; i < cardCount; i++) {
      await expect(cards.nth(i)).toBeVisible()
    }

    // 1. Click Roads and paving (data-f="roads")
    await roadsChip.click()
    await expect(roadsChip).toHaveAttribute('aria-pressed', 'true')
    await expect(allChip).toHaveAttribute('aria-pressed', 'false')

    // Count how many cards have data-t including 'roads'
    const roadCards = page.locator('#pgrid .card[data-t~="roads"]')
    const roadCount = await roadCards.count()
    await expect(pcount).toHaveText(`${roadCount} projects shown`)

    // The Black Perch Lounge & The Pin Hideout have roads -> visible
    await expect(page.locator('#pgrid .card:has-text("The Black Perch Lounge")')).toBeVisible()
    await expect(page.locator('#pgrid .card:has-text("The Pin Hideout")')).toBeVisible()
    // Dukes Cottages (build hosp, no roads) -> hidden
    await expect(page.locator('#pgrid .card:has-text("Dukes Cottages")')).toBeHidden()

    await saveScreenshot(pgridSection, 'chips-desktop-roads.png')

    // 2. Click Interiors (data-f="int")
    await intChip.click()
    await expect(intChip).toHaveAttribute('aria-pressed', 'true')
    await expect(roadsChip).toHaveAttribute('aria-pressed', 'false')

    const intCards = page.locator('#pgrid .card[data-t~="int"]')
    const intCount = await intCards.count()
    await expect(pcount).toHaveText(`${intCount} project${intCount === 1 ? '' : 's'} shown`)

    await expect(page.locator('#pgrid .card:has-text("The Black Perch Lounge")')).toBeVisible()
    await expect(page.locator('#pgrid .card:has-text("The Pin Hideout")')).toBeHidden()
    await expect(page.locator('#pgrid .card:has-text("Dukes Cottages")')).toBeHidden()

    await saveScreenshot(pgridSection, 'chips-desktop-interiors.png')

    // 3. Click All (data-f="all")
    await allChip.click()
    await expect(allChip).toHaveAttribute('aria-pressed', 'true')
    await expect(intChip).toHaveAttribute('aria-pressed', 'false')
    await expect(pcount).toHaveText(`${cardCount} projects shown`)

    for (let i = 0; i < cardCount; i++) {
      await expect(cards.nth(i)).toBeVisible()
    }
  })

  test('Filter chips work on mobile (375px)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const pgridSection = page.locator('section[aria-labelledby="pj-h"]')
    await pgridSection.scrollIntoViewIfNeeded()
    await page.waitForTimeout(200)

    const roadsChip = page.locator('.chip[data-f="roads"]')
    const pcount = page.locator('#pcount')

    await roadsChip.click()
    await expect(roadsChip).toHaveAttribute('aria-pressed', 'true')
    await expect(pcount).toContainText('projects shown')

    await saveScreenshot(pgridSection, 'chips-mobile-375-roads.png')
  })
})

test.describe('Phase C: Progressive Enhancement (JS Disabled)', () => {
  test.use({ javaScriptEnabled: false })

  test('Page renders complete content and project filter works via GET when JS is disabled', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })

    // 1. Initial load with JS disabled
    await page.goto('/')

    // Verify all core sections render
    await expect(page.locator('.hero')).toBeVisible()
    await expect(page.locator('.intent')).toBeVisible()
    await expect(page.locator('section.stmt')).toHaveCount(0)
    await expect(page.locator('#services')).toBeVisible()
    await expect(page.locator('section[aria-labelledby="pj-h"]')).toBeVisible()
    await expect(page.locator('.why')).toBeVisible()
    await expect(page.locator('.loc')).toBeVisible()
    await expect(page.locator('.cta')).toBeVisible()
    await expect(page.locator('footer')).toBeVisible()

    // 2. GET-based project filtering works on /projects with JS disabled
    const res = await page.goto('/projects?service=cabro-paving')
    expect(res?.status()).toBe(200)
    await expect(page.locator('#pg .card:has-text("The Black Perch Lounge")')).toBeVisible()
    await expect(page.locator('#pg .card:has-text("The Pin Hideout")')).toBeVisible()
    await expect(page.locator('#pg .card:has-text("Dukes Cottages")')).toBeHidden()
  })
})
