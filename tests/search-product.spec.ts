import { test, expect } from '@playwright/test';

test('search returns matching products', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('search-query').fill('hammer');
  await page.getByTestId('search-submit').click();

  await expect(page.getByTestId('search_completed')).toBeVisible();
  await expect(page.locator('[data-test^="product-"]').first()).toBeVisible();
});