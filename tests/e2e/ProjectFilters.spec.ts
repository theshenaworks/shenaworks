import { test, expect } from '@playwright/test'

test.describe('Project Filters (JavaScript Enabled)', () => {
  test('Filtering by service narrows the project list and hides non-matching projects', async ({
    page,
  }) => {
    await page.goto('/projects')

    // Initial state: both cabro paving and general construction projects are visible
    await expect(page.locator('a[href="/projects/the-black-perch-lounge"]')).toBeVisible()
    await expect(page.locator('a[href="/projects/dukes-cottages-restaurant-and-garden"]')).toBeVisible()

    // Open filter panel and select Cabro paving
    await page.click('#ft')
    const serviceCheckbox = page.locator('#pf input[name="service"][value="cabro-paving"]')
    await expect(serviceCheckbox).toBeVisible()
    await serviceCheckbox.check()

    // Cabro paving project is visible; Dukes Cottages (general construction only) is filtered out
    await expect(page.locator('a[href="/projects/the-black-perch-lounge"]')).toBeVisible()
    await expect(
      page.locator('a[href="/projects/dukes-cottages-restaurant-and-garden"]'),
    ).not.toBeVisible()
  })

  test('Direct URL with filter query parameter pre-selects filter and filters projects', async ({
    page,
  }) => {
    await page.goto('/projects?service=cabro-paving')
    await expect(page.locator('a[href="/projects/the-black-perch-lounge"]')).toBeVisible()
    await expect(
      page.locator('a[href="/projects/dukes-cottages-restaurant-and-garden"]'),
    ).not.toBeVisible()
  })

  test('Filtering by sector isolates matching projects', async ({ page }) => {
    await page.goto('/projects')

    await page.click('#ft')
    const residentialCheckbox = page.locator('#pf input[name="sector"][value="residential"]')
    await expect(residentialCheckbox).toBeVisible()
    await residentialCheckbox.check()

    await expect(page.locator('a[href="/projects/stone-lounge-and-villas"]')).toBeVisible()
    await expect(
      page.locator('a[href="/projects/dukes-cottages-restaurant-and-garden"]'),
    ).not.toBeVisible()
  })
})

test.describe('Project Filters (Progressive Enhancement - JS Disabled)', () => {
  test.use({ javaScriptEnabled: false })

  test('Filtering works via standard GET submission with JS disabled', async ({ page }) => {
    const res = await page.goto('/projects?service=cabro-paving')
    expect(res?.status()).toBe(200)

    await expect(page.locator('h1')).toContainText('Work we can show you')
    await expect(page.locator('a[href="/projects/the-black-perch-lounge"]')).toBeVisible()
    await expect(
      page.locator('a[href="/projects/dukes-cottages-restaurant-and-garden"]'),
    ).not.toBeVisible()
  })
})
