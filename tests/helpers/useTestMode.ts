import type { Page } from '@playwright/test';

export const useTestMode = async (page: Page) => {
  await page.addInitScript(() => {
    window.IS_PLAYWRIGHT = true;
  });
};
