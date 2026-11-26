import { type Locator, type Page, expect } from '@playwright/test';

import { TEST_ID } from 'shared/constants/testId';

export class QuestionFoldersList {
  readonly page: Page;
  readonly section: Locator;
  readonly addButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.section = page.getByTestId(TEST_ID.questionPage.foldersList);
    this.addButton = this.section.getByRole('button', { name: 'Добавить' });
  }

  private getAddFolderDialog() {
    return this.page.getByRole('dialog').filter({ hasText: 'Добавить папку' });
  }

  private getRemoveFolderDialog() {
    return this.page.getByRole('dialog').filter({ hasText: 'Удалить вопрос из папки?' });
  }

  async expectFolderVisible(name: string) {
    await expect(this.section.getByText(name, { exact: true })).toBeVisible();
  }

  async expectFolderHidden(name: string) {
    await expect(this.section.getByText(name, { exact: true })).toBeHidden();
  }

  async clickAddFolder() {
    await this.addButton.click();
  }

  async expectAddFolderDialogVisible() {
    await expect(this.getAddFolderDialog()).toBeVisible();
  }

  async expectAddFolderDialogHidden() {
    await expect(this.getAddFolderDialog()).toBeHidden();
  }

  async selectFolderInDialog(name: string) {
    await this.getAddFolderDialog().locator('input').fill(name);
    await this.page.getByRole('menuitem', { name }).click();
  }

  async submitAddFolder() {
    await this.getAddFolderDialog().getByRole('button', { name: 'Сохранить' }).click();
  }

  async cancelAddFolder() {
    await this.getAddFolderDialog().getByRole('button', { name: 'Отменить' }).click();
  }

  async clickRemoveFolder(name: string) {
    const removeFolderButton = this.section
      .getByTestId(TEST_ID.questionPage.foldersListItem)
      .filter({ hasText: name })
      .getByRole('button');

    await removeFolderButton.click();
  }

  async expectRemoveFolderDialogVisible() {
    await expect(this.getRemoveFolderDialog()).toBeVisible();
  }

  async expectRemoveFolderDialogHidden() {
    await expect(this.getRemoveFolderDialog()).toBeHidden();
  }

  async confirmRemoveFolder() {
    await this.getRemoveFolderDialog().getByRole('button', { name: 'Удалить' }).click();
  }

  async cancelRemoveFolder() {
    await this.getRemoveFolderDialog().getByRole('button', { name: 'Отменить' }).click();
  }

  async mockLinkApiServerError() {
    await this.page.route('**/v1/folders/*/question/link/', async (route) => {
      await (route.request().method() === 'POST'
        ? route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({
              type: 'server_error',
              errors: [{ detail: 'Internal server error', code: 'server_error' }],
            }),
          })
        : route.continue());
    });
  }
}
