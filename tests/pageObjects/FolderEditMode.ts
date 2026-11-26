import { type Locator, type Page, expect } from '@playwright/test';

import { TEST_ID } from 'shared/constants/testId';

export class FolderEditMode {
  readonly page: Page;
  readonly nameRu: Locator;
  readonly nameEn: Locator;
  readonly shortDescriptionRu: Locator;
  readonly shortDescriptionEn: Locator;
  readonly internalResolution: Locator;
  readonly descriptionRu: Locator;
  readonly descriptionEn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameRu = this.getFieldLocatorByLabel('Название RU').locator('input');
    this.nameEn = this.getFieldLocatorByLabel('Название EN').locator('input');
    this.shortDescriptionRu = this.getFieldLocatorByLabel('Краткое описание на портал RU').locator('textarea');
    this.shortDescriptionEn = this.getFieldLocatorByLabel('Краткое описание на портал EN').locator('textarea');
    this.internalResolution = this.getFieldLocatorByLabel('Внутренняя информация').locator('[contentEditable="true"]');
    this.descriptionRu = this.getFieldLocatorByLabel('Для пользователя RU').locator('[contentEditable="true"]');
    this.descriptionEn = this.getFieldLocatorByLabel('Для пользователя EN').locator('[contentEditable="true"]');
  }

  private getFieldLocatorByLabel(label: string) {
    return this.page.getByTestId(TEST_ID.formField).filter({ hasText: label });
  }

  async fillNameRu(name: string) {
    await this.nameRu.fill(name);
  }

  async fillNameEn(name: string) {
    await this.nameEn.fill(name);
  }

  async fillShortDescriptionRu(description: string) {
    await this.shortDescriptionRu.fill(description);
  }

  async fillShortDescriptionEn(description: string) {
    await this.shortDescriptionEn.fill(description);
  }

  async fillInternalResolution(resolution: string) {
    await this.internalResolution.fill(resolution);
  }

  async fillDescriptionRu(description: string) {
    await this.descriptionRu.fill(description);
  }

  async fillDescriptionEn(description: string) {
    await this.descriptionEn.fill(description);
  }

  async clickAutoTranslate() {
    const buttons = this.page.getByRole('button', { name: 'Автоперевод' });
    const count = await buttons.count();

    for (let i = 0; i < count; i++) {
      await buttons.nth(i).click();
      await expect(buttons.nth(i)).toBeEnabled();
    }
  }
}
