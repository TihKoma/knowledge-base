import { type Locator, type Page } from '@playwright/test';

import { TEST_ID } from 'shared/constants/testId';

import { getStableHeight } from '../helpers';

import { AddQuestionModal } from './AddQuestionModal';
import { TreePage } from './TreePage';

export class FolderPage extends TreePage {
  readonly skeleton: Locator;
  readonly previewContainer: Locator;
  readonly editMode: Locator;
  readonly header: Locator;
  readonly content: Locator;
  readonly childList: Locator;
  readonly addContentButton: Locator;
  readonly toast: Locator;
  readonly toastCloseButton: Locator;

  constructor(page: Page) {
    super(page);
    this.skeleton = page.getByTestId(TEST_ID.folderPage.skeleton);
    this.previewContainer = page.getByTestId(TEST_ID.folderPage.preview);
    this.editMode = page.getByTestId(TEST_ID.folderPage.editMode);
    this.header = page.getByTestId(TEST_ID.folderPage.header);
    this.content = page.getByTestId(TEST_ID.folderPage.content);
    this.childList = this.previewContainer.locator('[aria-label="Список дочерних элементов"]');
    this.addContentButton = this.header.getByTitle('Добавить контент');
    this.toast = page.locator('[data-toast]');
    this.toastCloseButton = this.toast.locator('[aria-label="Close"]');
  }

  async enterEditMode() {
    const editBtn = this.header.getByTitle('Редактировать контент');

    await editBtn.click();
  }

  async fillDescription(description: string, lang: 'Ru' | 'En' = 'Ru') {
    const labelPattern = new RegExp(`Описание ${lang.toUpperCase()}`, 'i');

    await this.page
      .getByTestId(TEST_ID.formField)
      .filter({ hasText: labelPattern })
      .locator('.cm-content')
      .fill(description);
  }

  async deleteFolder() {
    await this.header.getByTitle('Удалить папку').click();
    await this.page.getByRole('dialog').getByRole('button', { name: 'Удалить' }).click();
  }

  async saveChanges() {
    await this.header.getByRole('button', { name: 'Сохранить' }).click();
  }

  async cancelChanges() {
    await this.header.getByRole('button', { name: 'Отменить' }).click();
  }

  async waitForEditModeHidden() {
    await this.editMode.waitFor({ state: 'hidden' });
  }

  async togglePreviewLanguage(lang: 'RU' | 'EN') {
    await this.previewContainer.getByTitle(`Изменить язык на ${lang}`).click();
  }

  async setViewportSizeToFitContent() {
    const width = this.page.viewportSize()!.width;
    const height = await getStableHeight(this.content);

    await this.page.setViewportSize({ width, height: height + 100 });
  }

  async mockUpdateServerError() {
    await this.page.route('**/v1/folders/*/', async (route) => {
      await (route.request().method() === 'PATCH'
        ? route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({ detail: 'Internal server error' }),
          })
        : route.continue());
    });
  }

  async openAddQuestionModal() {
    const addQuestionModal = new AddQuestionModal(this.page);

    await this.addContentButton.click();
    await this.page.getByRole('button', { name: 'Добавить вопрос' }).click();

    await addQuestionModal.expectVisible();
  }
}
