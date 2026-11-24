import { test, expect } from '@playwright/test'

test.describe('Enquiry Flows', () => {
  test('Submitting empty form triggers error banner with field anchors', async ({ page }) => {
    await page.goto('/contact')
    await page.click('#sb')

    // Error summary banner should be visible with links to required fields
    const summary = page.locator('#sum')
    await expect(summary).toBeVisible()
    await expect(summary).toContainText('Please fix')

    // Required fields are marked invalid with inline error spans
    await expect(page.locator('#name-e')).toBeVisible()
    await expect(page.locator('#phone-e')).toBeVisible()
    await expect(page.locator('#service-e')).toBeVisible()
    await expect(page.locator('#sl a[href="#consent"]')).toBeVisible()
  })

  test('Submitting a project quote (F1) completes and redirects to thank-you', async ({ page }) => {
    await page.goto('/contact')

    // Blur validation check on phone field
    await page.fill('#phone', '123')
    await page.locator('#name').focus()
    await expect(page.locator('#phone-e')).toBeVisible()

    await page.fill('#name', 'John Mwangi')
    await page.fill('#phone', '0712 345 678')
    await page.locator('#name').focus()
    await expect(page.locator('#phone-e')).not.toBeVisible()

    await page.fill('#cf input[name="email"]', 'john@example.com')
    await page.fill('#org', 'Meru Highlands Farm')
    await page.selectOption('#service', 'road-construction-and-earthworks')
    await page.fill('#location', 'Makutano, Meru')
    await page.fill('#message', 'We need a 1.2km access road formed, cambered and compacted.')
    await page.check('#consent')

    await page.click('#sb')

    await page.waitForURL('**/thank-you?type=project**', { timeout: 30000 })
    await expect(page.locator('h1')).toContainText('Thank you')
  })

  test('Pre-filled machine hire flow (F2) loads machine preset and submits successfully', async ({
    page,
  }) => {
    await page.goto('/contact?type=hire&equipment=any-excavator')

    // Machine select should be pre-selected to any-excavator
    await expect(page.locator('input[name="type"][value="hire"]')).toBeChecked()
    await expect(page.locator('#equipment')).toHaveValue('any-excavator')

    await page.fill('#name', 'David Kirimi')
    await page.fill('#phone', '+254 745 613 252')
    await page.fill('#location', 'Nanyuki town')

    // Hire start date (tomorrow)
    const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10)
    await page.fill('#start', tomorrow)
    await page.selectOption('#dur', '1–2 weeks')
    await page.check('#consent')

    await page.click('#sb')

    await page.waitForURL('**/thank-you?type=hire**', { timeout: 30000 })
    await expect(page.locator('h1')).toContainText('Thank you')
  })
})
