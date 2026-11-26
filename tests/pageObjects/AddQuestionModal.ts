import { type Locator, type Page, expect } from '@playwright/test';

import { TEST_ID } from 'shared/constants/testId';

export enum AddQuestionMode {
  NEW = 'Новый',
  EXISTING = 'Существующий',
}

export class AddQuestionModal {
  readonly page: Page;
  readonly root: Locator;
  readonly nameInput: Locator;
  readonly submitButton: Locator;
  readonly cancelButton: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.getByTestId(TEST_ID.createQuestionModal);
    this.nameInput = this.root.getByPlaceholder('Введите название');
    this.submitButton = this.root.getByRole('button', { name: 'Сохранить' });
    this.cancelButton = this.root.getByRole('button', { name: 'Отменить' });
    this.closeButton = this.root.locator('[aria-label="Close dialog"]');
  }

  async changeMode(mode: AddQuestionMode) {
    await this.root.getByRole('radio', { name: mode }).click();
  }

  async fillName(name: string) {
    await this.nameInput.fill(name);
  }

  async selectExistingQuestion(name: string) {
    await this.fillName(name);
    await this.page.getByRole('menuitem', { name }).click();
  }

  async submit() {
    await this.submitButton.click();
  }

  async submitAndVerifyRequest(expectedBody: Record<string, unknown>) {
    const requestPromise = this.page.waitForRequest(
      (request) => request.url().includes('/v1/questions/') && request.method() === 'POST',
    );

    await this.submitButton.click();

    const request = await requestPromise;

    expect(request.postDataJSON()).toEqual(expect.objectContaining(expectedBody));
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async close() {
    await this.closeButton.click();
  }

  async expectVisible() {
    await expect(this.root).toBeVisible();
  }

  async expectHidden() {
    await expect(this.root).toBeHidden();
  }

  async mockValidationErrorResponse() {
    await this.page.route('**/v1/questions/', async (route) => {
      await (route.request().method() === 'POST'
        ? route.fulfill({
            status: 400,
            contentType: 'application/json',
            body: JSON.stringify({
              type: 'validation_error',
              errors: [{ attr: 'nameRu', detail: 'Вопрос с таким названием уже существует', code: 'exist' }],
            }),
          })
        : route.continue());
    });
  }

  async mockServerErrorResponse() {
    await this.page.route('**/v1/questions/', async (route) => {
      await (route.request().method() === 'POST'
        ? route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({ detail: 'Internal server error' }),
          })
        : route.continue());
    });
  }
}
