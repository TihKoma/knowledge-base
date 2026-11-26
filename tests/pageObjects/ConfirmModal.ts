import { type Locator, type Page, expect } from '@playwright/test';

import { TEST_ID } from 'shared/constants/testId';

export class ConfirmModal {
  readonly page: Page;
  readonly root: Locator;
  readonly saveButton: Locator;
  readonly dontSaveButton: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.getByTestId(TEST_ID.confirmModal);
    this.saveButton = this.root.getByRole('button', { name: 'Сохранить' });
    this.dontSaveButton = this.root.getByRole('button', { name: 'Не сохранять' });
    this.closeButton = this.root.locator('button[aria-label="Close dialog"]');
  }

  async expectVisible() {
    await expect(this.root).toBeVisible();
  }

  async expectHidden() {
    await expect(this.root).toBeHidden();
  }

  async clickSave() {
    await this.saveButton.click();
  }

  async clickDontSave() {
    await this.dontSaveButton.click();
  }

  async clickClose() {
    await this.closeButton.click();
  }
}
