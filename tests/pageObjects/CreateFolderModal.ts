import { type Locator, type Page } from '@playwright/test';

import { TEST_ID } from 'shared/constants/testId';

export class CreateFolderModal {
  readonly root: Locator;

  constructor(page: Page) {
    this.root = page.getByTestId(TEST_ID.createFolderModal);
  }

  async fillName(name: string) {
    await this.root.getByPlaceholder('Введите название').fill(name);
  }

  async fillDescription(description: string) {
    await this.root.getByPlaceholder('Введите краткое описание').fill(description);
  }

  async submit() {
    await this.root.getByRole('button', { name: 'Сохранить' }).click();
  }
}
