import { type Locator, type Page, expect } from '@playwright/test';

import { TEST_ID } from 'shared/constants/testId';

import { getStableHeight } from '../../helpers';
import { TreePage } from '../TreePage';

import { AnswerDrawer } from './AnswerDrawer';
import { AnswerItem } from './AnswerItem';
import { QuestionEditMode } from './QuestionEditMode';
import { QuestionFoldersList } from './QuestionFoldersList';

export class QuestionPage extends TreePage {
  readonly header: Locator;
  readonly content: Locator;
  readonly addAnswerButton: Locator;
  readonly emptyStateText: Locator;
  readonly toast: Locator;
  readonly toastCloseButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = page.getByTestId(TEST_ID.questionPage.header);
    this.content = page.getByTestId(TEST_ID.questionPage.content);
    this.addAnswerButton = this.content.getByRole('button', { name: 'Ответ', exact: true });
    this.emptyStateText = page.getByText('Здесь пока ничего нет');
    this.toast = page.locator('[data-toast]');
    this.toastCloseButton = this.toast.locator('[aria-label="Close"]');
  }

  getAnswerDrawer(): AnswerDrawer {
    return new AnswerDrawer(this.page);
  }

  getAnswerItem(index: number): AnswerItem {
    return new AnswerItem(this.page, index);
  }

  getEditMode(): QuestionEditMode {
    return new QuestionEditMode(this.page);
  }

  getFoldersList(): QuestionFoldersList {
    return new QuestionFoldersList(this.page);
  }

  async navigateToQuestionByPath(path: string[]) {
    await this.navigateToTreePath(path);
  }

  getAnswerItems() {
    return this.content.getByTestId(TEST_ID.questionPage.answer);
  }

  async clickAddAnswerButton() {
    await this.addAnswerButton.click();
  }

  async expectAnswersCount(count: number) {
    await expect(this.getAnswerItems()).toHaveCount(count);
  }

  async expectEmptyState() {
    await expect(this.emptyStateText).toBeVisible();
  }

  async setViewportSizeToFitContent() {
    const width = this.page.viewportSize()!.width;
    const height = await getStableHeight(this.content);

    await this.page.setViewportSize({ width, height: height + 100 });
  }

  async mockUpdateServerError() {
    await this.page.route('**/v1/questions/**', async (route) => {
      await (route.request().method() === 'PATCH'
        ? route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({ detail: 'Internal server error' }),
          })
        : route.continue());
    });
  }

  async enterEditMode() {
    await this.header.getByTitle('Редактировать контент').click();
  }

  async saveChanges() {
    await this.header.getByRole('button', { name: 'Сохранить' }).click();
  }

  async cancelChanges() {
    await this.header.getByRole('button', { name: 'Отменить' }).click();
  }

  async clickDeleteButton() {
    await this.header.getByTitle('Удалить вопрос').click();
  }

  async waitForSaveComplete() {
    await this.header.getByRole('button', { name: 'Сохранить' }).waitFor({ state: 'hidden' });
  }

  async togglePreviewLanguage(lang: 'RU' | 'EN') {
    await this.content.getByTitle(`Изменить язык на ${lang}`).click();
  }

  async expectEditMode() {
    await expect(this.header.getByRole('button', { name: 'Сохранить' })).toBeVisible();
  }

  async expectPreviewMode() {
    await expect(this.header.getByTitle('Редактировать контент')).toBeVisible();
  }

  async expectSaveButtonDisabled() {
    await expect(this.header.getByRole('button', { name: 'Сохранить' })).toBeDisabled();
  }

  async expectSaveButtonEnabled() {
    await expect(this.header.getByRole('button', { name: 'Сохранить' })).toBeEnabled();
  }

  async dismissToast() {
    await this.toastCloseButton.click();
    await expect(this.toast).toBeHidden();
  }
}
