import { expect, test } from '@playwright/test';
import { expectScreenshot } from '@yandex-infradev/playwright-helpers';

import { TEST_ID } from '../../src/shared/constants/testId';
import { TEST_ROBOT_NAME } from '../constants';
import { useTestMode, withHar } from '../helpers';

test.describe('HomePage', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await withHar({ page, testInfo });
    await useTestMode(page);
    await page.clock.setFixedTime(new Date('2026-01-23T10:00:00.000Z'));
    await page.goto('/', { waitUntil: 'load' });

    await page.waitForLoadState('networkidle');
  });

  test('home page root render', async ({ page }) => {
    await expectScreenshot({ page, name: 'home-page', fullPage: true });
  });

  test('content filter functionality', async ({ page }) => {
    const filterButton = page.getByTestId(TEST_ID.contentFilter.button);

    await filterButton.click();

    const modal = page.getByTestId(TEST_ID.contentFilter.modal);

    await expect(modal).toBeVisible();

    const searchInputContainer = modal.getByTestId(TEST_ID.contentFilter.searchInput);
    const searchInput = searchInputContainer.locator('input[type="text"]').first();

    await searchInput.fill(TEST_ROBOT_NAME);

    await page.waitForTimeout(1000);
    await page.waitForLoadState('networkidle');
    await page.getByText(`@${TEST_ROBOT_NAME}`).click();

    await expectScreenshot({ page, name: 'content-filter-modal-with-robot', fullPage: false });

    const applyButton = page.getByTestId(TEST_ID.contentFilter.applyButton);

    await applyButton.click();

    await expect(modal).not.toBeVisible({ timeout: 5000 });

    await page.waitForLoadState('networkidle');
    await expectScreenshot({ page, name: 'home-page-with-filter', fullPage: true });
  });
});
