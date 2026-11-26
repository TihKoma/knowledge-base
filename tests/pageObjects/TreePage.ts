import { type Locator, type Page, expect } from '@playwright/test';

import { TEST_ID } from '../../src/shared/constants/testId';

export class TreePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  public async navigateToTreePath(path: string[]) {
    for (let i = 0; i < path.length; i++) {
      const nodeName = path[i];

      if (!nodeName) {
        throw new Error(`Invalid path: element at index ${i} is undefined`);
      }

      const isLast = i === path.length - 1;

      if (isLast) {
        await this.clickTreeNode(nodeName);

        const isQuestionPage = this.page.url().includes('/question/');
        const headerLocator = this.page.getByTestId(
          isQuestionPage ? TEST_ID.questionPage.header : TEST_ID.folderPage.header,
        );

        await headerLocator.getByText(nodeName).waitFor({ state: 'visible' });
      } else {
        await this.expandTreeNode(nodeName);
        await this.expectTreeNodeExpanded(nodeName);

        const nextNodeName = path[i + 1];

        if (!nextNodeName) {
          throw new Error(`Invalid path: element at index ${i + 1} is undefined`);
        }

        await this.expectTreeNodeVisible(nextNodeName);
      }
    }
  }

  public async expandTreeNode(name: string) {
    await this.expectTreeNodeVisible(name);

    const node = this.getTreeNode(name);
    const isExpanded = await node.getAttribute('data-expanded');

    if (isExpanded === 'true') {
      return;
    }

    await this.getTreeNodeArrow(name).click();
    await this.expectTreeNodeExpanded(name);
  }

  public async collapseTreeNode(name: string) {
    const node = this.getTreeNode(name);
    const isExpanded = await node.getAttribute('data-expanded');

    if (isExpanded !== 'true') {
      return;
    }

    await this.getTreeNodeArrow(name).click();
    await this.expectTreeNodeCollapsed(name);
  }

  public async clickTreeNode(name: string) {
    await this.getTreeNode(name).click();
  }

  public async expectTreeNodeVisible(name: string) {
    await this.getTreeNode(name).waitFor({ state: 'visible' });
  }

  public async expectTreeNodeHidden(name: string) {
    await this.getTreeNode(name).waitFor({ state: 'hidden' });
  }

  public async expectTreeNodeExpanded(name: string) {
    await expect(this.getTreeNode(name)).toHaveAttribute('data-expanded', 'true');
  }

  public async expectTreeNodeCollapsed(name: string) {
    await expect(this.getTreeNode(name)).toHaveAttribute('data-expanded', 'false');
  }

  public async expectTreeNodeLoading(name: string) {
    await expect(this.getTreeNode(name)).toHaveAttribute('data-loading', 'true');
  }

  public getTreeNode(name: string): Locator {
    return this.page.getByTestId(TEST_ID.tree.container).getByTitle(name);
  }

  private getTreeNodeArrow(name: string): Locator {
    return this.getTreeNode(name).getByTestId(TEST_ID.tree.arrow);
  }
}
