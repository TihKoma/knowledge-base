import { expect, test } from '@playwright/test';
import { expectScreenshot } from '@yandex-infradev/playwright-helpers';

import { useTestMode } from '../helpers';
import { withHar } from '../helpers/withHar';
import { MaintenancePage } from '../pageObjects/MaintenancePage';

test.describe('MaintenanceScreen', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await useTestMode(page);
    await withHar({ page, testInfo });
  });

  test('renders on 418 response', async ({ page }) => {
    const maintenancePage = new MaintenancePage(page);

    await maintenancePage.mockMaintenanceResponse();
    await page.goto('/');
    await maintenancePage.expectVisible();
    await expectScreenshot({ page, name: 'maintenance-screen' });
  });

  test('polls /myself and reloads after maintenance recovery', async ({ page }) => {
    await page.clock.install({ time: new Date('2026-01-23T10:00:00.000Z') });

    const maintenancePage = new MaintenancePage(page);

    await maintenancePage.mockMaintenanceWithRecovery();
    await page.goto('/');
    await maintenancePage.expectVisible();

    const pollRequestPromise = page.waitForRequest('**/back/v1/users/myself/');
    const reloadPromise = page.waitForEvent('framenavigated');

    await page.clock.fastForward(36_000);

    const pollRequest = await pollRequestPromise;

    expect(pollRequest.method()).toBe('GET');
    expect(pollRequest.url()).toContain('/back/v1/users/myself/');

    await reloadPromise;
    await maintenancePage.expectNotVisible();
  });
});
