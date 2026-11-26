import { type Locator, type Page, expect } from '@playwright/test';

import { TEST_ID } from 'shared/constants/testId';

const makeMaintenance418 = () =>
  ({
    status: 418,
    contentType: 'application/json',
    body: JSON.stringify({ errors: [{ code: 'technical_work', detail: 'Технические работы, приходите попозже' }] }),
  }) as const;

export class MaintenancePage {
  readonly page: Page;
  readonly container: Locator;

  constructor(page: Page) {
    this.page = page;
    this.container = page.getByTestId(TEST_ID.maintenanceScreen.container);
  }

  async mockMaintenanceResponse(): Promise<void> {
    await this.page.route('**/back/**', (route) => route.fulfill(makeMaintenance418()));
  }

  async mockMaintenanceWithRecovery(): Promise<void> {
    let myselfCallCount = 0;
    let isRecovered = false;

    await this.page.route('**/back/**', async (route) => {
      if (isRecovered) {
        await route.continue();

        return;
      }

      const isMyselfRequest = route.request().url().includes('back/v1/users/myself');

      if (isMyselfRequest) {
        myselfCallCount++;

        if (myselfCallCount > 1) {
          isRecovered = true;
          await route.continue();

          return;
        }
      }

      await route.fulfill(makeMaintenance418());
    });
  }

  async expectVisible(): Promise<void> {
    await expect(this.container).toBeVisible();
  }

  async expectNotVisible(): Promise<void> {
    await expect(this.container).not.toBeVisible();
  }
}
