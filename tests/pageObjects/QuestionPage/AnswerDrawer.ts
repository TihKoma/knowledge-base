import { type Locator, type Page, expect } from '@playwright/test';

import { TEST_ID } from 'shared/constants/testId';

export class AnswerDrawer {
  readonly root: Locator;
  readonly page: Page;
  readonly closeButton: Locator;
  readonly editButton: Locator;
  readonly deleteButton: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly responseTemplateRuField: Locator;
  readonly responseTemplateEnField: Locator;
  readonly editorsField: Locator;
  readonly expertsField: Locator;
  readonly expandFullscreenButton: Locator;
  readonly collapseFullscreenButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.getByTestId(TEST_ID.answerDrawer);
    this.closeButton = this.root.getByRole('button', { name: /Закрыть/i });
    this.editButton = this.root.getByRole('button', { name: /Редактировать/i });
    this.deleteButton = this.root.getByTitle('Удалить ответ');
    this.saveButton = this.root.getByRole('button', { name: 'Сохранить' });
    this.cancelButton = this.root.getByRole('button', { name: 'Отменить' });
    this.expandFullscreenButton = this.root.getByTitle('Развернуть на весь экран');
    this.collapseFullscreenButton = this.root.getByTitle('Свернуть');
    this.responseTemplateRuField = this.getFieldByLabel('Текст шаблона', 'textarea');
    this.responseTemplateEnField = this.getFieldByLabel('Перевод текста шаблона', 'textarea');
    this.editorsField = this.getFieldByLabel('Редактор', 'button');
    this.expertsField = this.getFieldByLabel('Эксперт', 'button');
  }

  private getFieldByLabel(label: string, field: string) {
    return this.root.getByTestId(TEST_ID.formField).filter({ hasText: label }).locator(field);
  }

  async expectVisible() {
    await expect(this.root).toBeVisible();
  }

  async expectHidden() {
    await expect(this.root).toBeHidden();
  }

  async expectViewMode() {
    await expect(this.editButton).toBeVisible();
    await expect(this.saveButton).toBeHidden();
  }

  async expectEditMode() {
    await expect(this.saveButton).toBeVisible();
    await expect(this.editButton).toBeHidden();
  }

  async clickClose() {
    await this.closeButton.click();
  }

  async clickEditButton() {
    await this.editButton.click();
  }

  async clickDeleteButton() {
    await this.deleteButton.click();
  }

  async clickSaveButton() {
    await this.saveButton.click();
  }

  async clickCancelButton() {
    await this.cancelButton.click();
  }

  async fillResponseTemplateRu(text: string) {
    await this.responseTemplateRuField.fill(text);
  }

  async fillResponseTemplateEn(text: string) {
    await this.responseTemplateEnField.fill(text);
  }

  async selectEditors(names: string[]) {
    await this.selectSuggestPopupValues(this.editorsField, names);
  }

  async selectExperts(names: string[]) {
    await this.selectSuggestPopupValues(this.expertsField, names);
  }

  private async selectSuggestPopupValues(trigger: Locator, names: string[]) {
    const popup = this.page.getByRole('dialog');

    for (const name of names) {
      await trigger.click();
      await popup.locator('input').fill(name);
      await popup.getByText(`${name}@`).click();
      await popup.getByRole('button', { name: 'Сохранить' }).click();
    }
  }

  async clickExpandFullscreen() {
    await this.expandFullscreenButton.click();
    await expect(this.collapseFullscreenButton).toBeVisible();
  }

  async clickCollapseFullscreen() {
    await this.collapseFullscreenButton.click();
    await expect(this.expandFullscreenButton).toBeVisible();
  }

  async expectFullscreen() {
    await expect(this.collapseFullscreenButton).toBeVisible();
    await expect(this.expandFullscreenButton).toBeHidden();
  }

  async expectNotFullscreen() {
    await expect(this.expandFullscreenButton).toBeVisible();
    await expect(this.collapseFullscreenButton).toBeHidden();
  }

  async mockUpdateServerError() {
    await this.page.route('**/v1/questions/*/answers/**', async (route) => {
      await (route.request().method() === 'PATCH'
        ? route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({ detail: 'Internal server error' }),
          })
        : route.continue());
    });
  }

  async changeStatus(status: 'ACTUAL' | 'NEED_REVIEW' | 'NOT_RELEVANT' | 'DRAFT') {
    const button = this.root.getByTestId(TEST_ID.formField).filter({ hasText: 'Статус' }).getByRole('button');
    const statusMap = {
      ACTUAL: 'Актуально',
      NEED_REVIEW: 'Требует пересмотра',
      NOT_RELEVANT: 'Устарело',
      DRAFT: 'Черновик',
    };

    await button.click();
    await this.page.getByRole('menuitem', { name: statusMap[status] }).click();

    await expect(button).toHaveText(statusMap[status]);
    await expect(button).not.toBeDisabled();
  }
}
