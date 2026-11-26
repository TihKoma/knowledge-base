import { test } from '@playwright/test';

test('codegen', async ({ page }) => {
  await page.goto('/');
  await page.pause();
});
