import { expect, test } from '@playwright/test';
import { expectScreenshot } from '@yandex-infradev/playwright-helpers';

import { TEST_ID } from 'shared/constants/testId';

import { useTestMode, withHar } from '../helpers';
import { TreePage } from '../pageObjects/TreePage';

test.describe('Tree', () => {
  const ROOT_FOLDER_NAME = 'База знаний тест';
  const CHILD_FOLDER_NAME = 'Как юзать БЗ';
  const EMPTY_FOLDER_NAME = 'Пустая папка';
  let treePage: TreePage;

  test.beforeEach(async ({ page }, testInfo) => {
    treePage = new TreePage(page);
    await page.clock.setFixedTime(new Date('2026-01-23T10:00:00.000Z'));
    await withHar({ page, testInfo });
    await useTestMode(page);
    await page.goto('/');
  });

  test('Display root folders', async () => {
    await treePage.expectTreeNodeVisible(ROOT_FOLDER_NAME);

    await expect(treePage.getTreeNode(ROOT_FOLDER_NAME)).toBeVisible();
  });

  test('Expand nodes', async () => {
    await treePage.expandTreeNode(ROOT_FOLDER_NAME);
    await treePage.expectTreeNodeVisible(CHILD_FOLDER_NAME);
  });

  test('Expand folder with nested items', async ({ page }) => {
    const nodesToExpand = [ROOT_FOLDER_NAME, 'ABC и распределение ролей', 'Работа с базой знаний', 'Вопросы к статьям'];

    for (const node of nodesToExpand) {
      await treePage.expandTreeNode(node);
      await treePage.expectTreeNodeExpanded(node);
    }

    await expectScreenshot({ page, name: 'tree-expanded-folder-with-nested-items' });
  });

  test('Collapse expanded folder', async ({ page }) => {
    await treePage.expandTreeNode(ROOT_FOLDER_NAME);
    await treePage.expectTreeNodeVisible(CHILD_FOLDER_NAME);
    await expectScreenshot({ page, name: 'tree-expanded-folder' });

    await treePage.collapseTreeNode(ROOT_FOLDER_NAME);
    await treePage.expectTreeNodeHidden(CHILD_FOLDER_NAME);
    await expectScreenshot({ page, name: 'tree-collapsed-folder' });
  });

  test('Navigation by clicking on folder', async () => {
    const titleLocator = treePage.page.getByTestId(TEST_ID.folderPage.header).getByText(ROOT_FOLDER_NAME);

    await treePage.clickTreeNode(ROOT_FOLDER_NAME);
    await expect(titleLocator).toBeVisible();
  });

  test('Navigation by path', async () => {
    const titleLocator = treePage.page.getByTestId(TEST_ID.folderPage.header).getByText(CHILD_FOLDER_NAME);

    await treePage.navigateToTreePath([ROOT_FOLDER_NAME, CHILD_FOLDER_NAME]);
    await expect(titleLocator).toBeVisible();
  });

  test('Empty folder has no expand arrow', async () => {
    await treePage.expandTreeNode(ROOT_FOLDER_NAME);
    const emptyFolderNode = treePage.getTreeNode(EMPTY_FOLDER_NAME);
    const emptyFolderNodeArrow = emptyFolderNode.getByTestId(TEST_ID.tree.arrow);

    expect(emptyFolderNode).toBeVisible();
    expect(emptyFolderNodeArrow).not.toBeVisible();
  });

  test('Toggle tree', async ({ page }) => {
    const sidebarToggleButtonLocator = treePage.page.getByTestId(TEST_ID.layout.sidebarToggleButton);

    await sidebarToggleButtonLocator.click();
    await expectScreenshot({ page, name: 'tree-collapsed-sidebar' });

    await sidebarToggleButtonLocator.click();
    await expectScreenshot({ page, name: 'tree-expanded-sidebar' });
  });
});
