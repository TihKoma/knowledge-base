import { type Locator, type Page, expect } from '@playwright/test';

import { TEST_ID } from 'shared/constants/testId';

export class AnswerItem {
  readonly root: Locator;
  readonly page: Page;
  readonly legalEntityLabel: Locator;
  readonly subdivisionLabel: Locator;
  readonly statusLabel: Locator;
  readonly toggleButton: Locator;
  readonly openDrawerButton: Locator;
  readonly responseTemplate: Locator;
  readonly internalResolution: Locator;
  readonly macros: Locator;
  readonly audienceLabelPopup: Locator;

  constructor(page: Page, index: number) {
    this.page = page;
    this.root = page.getByTestId(TEST_ID.questionPage.answer).nth(index);
    this.legalEntityLabel = this.root.getByTestId(TEST_ID.questionPage.answerLegalEntityLabel);
    this.subdivisionLabel = this.root.getByTestId(TEST_ID.questionPage.answerSubdivisionLabel);
    this.statusLabel = this.root
      .getByText('Актуальный')
      .or(this.root.getByText('На проверке'))
      .or(this.root.getByText('Не актуален'))
      .or(this.root.getByText('Черновик'));
    this.toggleButton = this.root.locator('button[aria-expanded]');
    this.openDrawerButton = this.root.getByRole('button', { name: 'Открыть в шторке' });
    this.responseTemplate = this.root.getByText('Шаблон ответа');
    this.internalResolution = this.root.getByText('Внутренняя информация');
    this.macros = this.root.getByText('Макрос');
    this.audienceLabelPopup = this.page.getByTestId(TEST_ID.questionPage.audienceLabelPopup);
  }

  async isCollapsed(): Promise<boolean> {
    const ariaExpanded = await this.toggleButton.getAttribute('aria-expanded');

    return ariaExpanded === 'false';
  }

  async isExpanded(): Promise<boolean> {
    return !(await this.isCollapsed());
  }

  async expand() {
    if (await this.isCollapsed()) {
      await this.toggleButton.click();
      await this.page.waitForTimeout(500);
      await this.expectExpanded();
    }
  }

  async collapse() {
    if (await this.isExpanded()) {
      await this.toggleButton.click();
      await this.page.waitForTimeout(500);
      await this.expectCollapsed();
    }
  }

  async openInDrawer() {
    await this.openDrawerButton.click();
  }

  async clickAudienceLabel(type: 'legalEntity' | 'subdivision') {
    const label = type === 'legalEntity' ? this.legalEntityLabel : this.subdivisionLabel;

    await label.click();
  }

  async hoverAudienceLabel(type: 'legalEntity' | 'subdivision') {
    const label = type === 'legalEntity' ? this.legalEntityLabel : this.subdivisionLabel;

    await label.dispatchEvent('mouseenter');
  }

  async expectCollapsed() {
    await expect(this.toggleButton).toHaveAttribute('aria-expanded', 'false');
  }

  async expectExpanded() {
    await expect(this.toggleButton).toHaveAttribute('aria-expanded', 'true');
  }

  async expectPopoverVisible() {
    await expect(this.audienceLabelPopup).toBeVisible();
  }

  async expectPopoverContains(names: string[]) {
    for (const name of names) {
      await expect(this.audienceLabelPopup).toContainText(name);
    }
  }

  async expectInternalResolutionVisible() {
    await expect(this.internalResolution).toBeVisible();
  }

  async expectMacrosVisible() {
    await expect(this.macros).toBeVisible();
  }
}
