import { expect, test } from '@playwright/test';
import { expectScreenshot } from '@yandex-infradev/playwright-helpers';

import { useTestMode, withHar } from '../helpers';
import { AddQuestionModal, AddQuestionMode, ConfirmModal, FolderPage } from '../pageObjects';
import { CreateFolderModal } from '../pageObjects/CreateFolderModal';
import { FolderEditMode } from '../pageObjects/FolderEditMode';

test.describe('FolderPage', () => {
  let folderPage: FolderPage;

  test.beforeEach(async ({ page }, testInfo) => {
    await withHar({ page, testInfo });
    await useTestMode(page);
    await page.clock.setFixedTime(new Date('2026-01-23T10:00:00.000Z'));
    folderPage = new FolderPage(page);
    await page.goto('/');
  });

  test('render skeleton', async ({ page }) => {
    await folderPage.navigateToTreePath(['База знаний тест']);
    await page.route('**/back/v1/trees/**', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 5000));
      await route.continue();
    });
    await folderPage.clickTreeNode('Как юзать БЗ');

    await expect(folderPage.skeleton).toBeVisible();
    await expectScreenshot({ page, name: 'folder-page-skeleton' });
  });

  test('render preview', async ({ page }) => {
    await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);

    await expect(folderPage.previewContainer).toBeVisible();
    await expectScreenshot({ page, name: 'folder-page-preview-mode' });

    await folderPage.setViewportSizeToFitContent();

    await expectScreenshot({ page, name: 'folder-page-full-content', fullPage: true });
  });

  test('render edit mode', async ({ page }) => {
    await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);
    await folderPage.enterEditMode();

    await expect(folderPage.editMode).toBeVisible();
    await expectScreenshot({ page, name: 'folder-page-edit-mode' });

    await folderPage.setViewportSizeToFitContent();
    await expectScreenshot({ page, name: 'folder-page-edit-mode-full-content', fullPage: true });
  });

  test('toggle edit mode', async () => {
    await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);

    await expect(folderPage.editMode).toBeHidden();

    await folderPage.enterEditMode();
    await expect(folderPage.editMode).toBeVisible();

    await folderPage.cancelChanges();
    await expect(folderPage.editMode).toBeHidden();
  });

  test('toggle preview language', async ({ page }) => {
    await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);

    const contentRootBox = await folderPage.previewContainer.boundingBox();

    await page.setViewportSize({
      height: Math.round(contentRootBox!.height + 200),
      width: Math.round(contentRootBox!.width + 200),
    });

    await folderPage.togglePreviewLanguage('EN');
    await expect(folderPage.previewContainer).toBeVisible();
    await expectScreenshot({ page, name: 'folder-page-preview-mode-en' });
    await folderPage.togglePreviewLanguage('RU');
    await expect(folderPage.previewContainer).toBeVisible();
    await expectScreenshot({ page, name: 'folder-page-preview-mode-ru' });
  });

  test('render child elements', async ({ page }) => {
    await folderPage.navigateToTreePath(['База знаний тест']);
    await expect(folderPage.childList).toBeVisible();
    await folderPage.childList.scrollIntoViewIfNeeded();
    await expectScreenshot({ page, name: 'folder-page-child-folders' });
  });

  test('folder flow', async ({ page }) => {
    const INITIAL_FOLDER_NAME = 'База знаний тест';
    const FOLDER_NAME = 'Папка для автотеста';

    await test.step('prepare', async () => {
      await folderPage.navigateToTreePath([INITIAL_FOLDER_NAME]);

      /*
       * пока нет возможности выдать права на удаление - перед записью har нужно удалить папку вручную (База знаний тест -> Папка для автотеста)
       * const row = await folderPage.getChildRow(FOLDER_NAME);
       * if (await row.isVisible()) {
       *   await folderPage.navigateToTreePath([FOLDER_NAME]);
       *   await folderPage.deleteFolder();
       *   await folderPage.navigateToTreePath([INITIAL_FOLDER_NAME]);
       * }
       */
    });

    await test.step('create folder', async () => {
      const createFolderModal = new CreateFolderModal(page);

      await folderPage.addContentButton.click();

      await expect(page.getByRole('dialog').filter({ hasText: 'Добавить папку' })).toBeVisible();
      await expectScreenshot({ page, name: 'folder-content-creation-menu-visible' });

      await page.getByRole('button', { name: 'Добавить папку' }).click();

      await expectScreenshot({ page, name: 'folder-creation-empty-form' });

      await createFolderModal.fillName(FOLDER_NAME);
      await createFolderModal.fillDescription('Описание тестовой папки длинной ровно 50 символов.');

      await expectScreenshot({ page, name: 'folder-creation-filled-form' });

      await createFolderModal.submit();

      await expect(folderPage.header).toContainText(FOLDER_NAME);
    });

    await test.step('empty state', async () => {
      await expect(folderPage.previewContainer.getByText('Здесь пока ничего нет')).toBeVisible();
      await expectScreenshot({ page, name: 'folder-create-notification' });

      await folderPage.toastCloseButton.click();

      await expect(folderPage.toast).toBeHidden();
      await expectScreenshot({ page, name: 'folder-page-empty-state' });
    });

    await test.step('editing folder', async () => {
      const editMode = new FolderEditMode(page);

      await folderPage.enterEditMode();

      await editMode.fillNameRu(`${FOLDER_NAME}`);
      await editMode.fillShortDescriptionRu(
        'Обновленной описание тестовой папки с достаточным колличеством символов для прохождения валидации.',
      );
      await editMode.fillInternalResolution('Внутренняя информация');
      await editMode.fillDescriptionRu('Описание папки для пользователя RU');
      await editMode.fillDescriptionEn('Description of the folder for the EN user');
      await folderPage.setViewportSizeToFitContent();

      await expectScreenshot({ page, name: 'editing-folder-form', fullPage: true });

      await editMode.clickAutoTranslate();
      await folderPage.setViewportSizeToFitContent();

      await expectScreenshot({ page, name: 'editing-folder-form-translated', fullPage: true });
    });

    await test.step('save changes', async () => {
      await folderPage.saveChanges();
      await folderPage.waitForEditModeHidden();
      await folderPage.setViewportSizeToFitContent();

      await expectScreenshot({ page, name: 'folder-saved-view-ru' });

      await folderPage.togglePreviewLanguage('EN');
      await folderPage.setViewportSizeToFitContent();

      await expectScreenshot({ page, name: 'folder-saved-view-en' });
    });
  });

  test('create question', async ({ page }) => {
    const modal = new AddQuestionModal(page);
    const expectedBody = {
      nameRu: 'Вопрос для автотеста',
      nameEn: 'A question for the autotest',
    };

    await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);

    await test.step('open create question modal', async () => {
      await folderPage.openAddQuestionModal();
      await expectScreenshot({ page, name: 'create-question-show-modal' });
    });

    await test.step('name validation', async () => {
      await modal.submit();
      await expectScreenshot({ page, name: 'create-question-name-validation' });
    });

    await test.step('fill question name', async () => {
      await modal.fillName(expectedBody.nameRu);
      await expectScreenshot({ page, name: 'create-question-name-filled' });
    });

    await test.step('submit form', async () => {
      await modal.submitAndVerifyRequest(expectedBody);
      await expectScreenshot({ page, name: 'create-question-submit-form' });
    });
  });

  test('add existing question', async ({ page }) => {
    const modal = new AddQuestionModal(page);

    await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);

    await test.step('open add question modal', async () => {
      await folderPage.openAddQuestionModal();
      await expectScreenshot({ page, name: 'add-existing-question-show-modal' });
    });

    await test.step('change mode to existing', async () => {
      await modal.changeMode(AddQuestionMode.EXISTING);
      await expectScreenshot({ page, name: 'add-existing-question-mode-changed' });
    });

    await test.step('name validation', async () => {
      await modal.submit();
      await expectScreenshot({ page, name: 'add-existing-question-name-validation' });
    });

    await test.step('fill question name', async () => {
      await modal.selectExistingQuestion('Вопрос для добавления его в автотестах');
      await expectScreenshot({ page, name: 'add-existing-question-name-filled' });
    });

    await test.step('submit form', async () => {
      await modal.submit();
      await modal.expectHidden();
      await expectScreenshot({ page, name: 'add-existing-question-submit-form' });
    });
  });

  test('create question - handle creation error 500', async ({ page }) => {
    const modal = new AddQuestionModal(page);

    await modal.mockServerErrorResponse();
    await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);
    await folderPage.openAddQuestionModal();
    await modal.fillName('Вопрос для автотеста');
    await modal.submit();

    await expect(modal.submitButton).toBeEnabled();
    await expectScreenshot({ page, name: 'create-question-error-500' });
  });

  test('create question - handle validation error 400', async ({ page }) => {
    const modal = new AddQuestionModal(page);

    await modal.mockValidationErrorResponse();
    await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);
    await folderPage.openAddQuestionModal();
    await modal.fillName('Вопрос для автотеста');
    await modal.submit();

    await expect(modal.submitButton).toBeEnabled();
    await expectScreenshot({ page, name: 'create-question-error-400' });
  });

  test('create question - close question modal by esc', async ({ page }) => {
    const modal = new AddQuestionModal(page);

    await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);
    await folderPage.openAddQuestionModal();
    await modal.expectVisible();
    await page.keyboard.press('Escape');
    await modal.expectHidden();
  });

  test('create question - close question modal by close button', async ({ page }) => {
    const modal = new AddQuestionModal(page);

    await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);
    await folderPage.openAddQuestionModal();
    await modal.expectVisible();
    await modal.close();
    await modal.expectHidden();
  });

  test('unsaved changes - save and navigate', async ({ page }) => {
    // FOR_USER: На стенде должна существовать папка "Как юзать БЗ" в "База знаний тест"
    const editMode = new FolderEditMode(page);
    const confirmModal = new ConfirmModal(page);

    await test.step('enter edit mode and make changes', async () => {
      await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);
      await folderPage.enterEditMode();
      await editMode.fillShortDescriptionRu('Изменённое описание для автотеста проверки навигации.');
    });

    await test.step('try to navigate away', async () => {
      await folderPage.clickTreeNode('База знаний тест');
      await confirmModal.expectVisible();
      await expectScreenshot({ page, name: 'folder-unsaved-changes-modal' });
    });

    await test.step('click save - saves and navigates', async () => {
      await confirmModal.clickSave();
      await confirmModal.expectHidden();
      await expect(folderPage.header).toContainText('База знаний тест');
    });
  });

  test('unsaved changes - dont save and navigate', async ({ page }) => {
    // FOR_USER: На стенде должна существовать папка "Как юзать БЗ" в "База знаний тест"
    const editMode = new FolderEditMode(page);
    const confirmModal = new ConfirmModal(page);

    await test.step('enter edit mode and make changes', async () => {
      await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);
      await folderPage.enterEditMode();
      await editMode.fillShortDescriptionRu('Изменённое описание для автотеста проверки навигации - 123.');
    });

    await test.step('try to navigate away - click dont save', async () => {
      await folderPage.clickTreeNode('База знаний тест');
      await confirmModal.expectVisible();
      await confirmModal.clickDontSave();
      await confirmModal.expectHidden();
      await expect(folderPage.header).toContainText('База знаний тест');
    });
  });

  test('unsaved changes - dismiss modal and stay', async ({ page }) => {
    // FOR_USER: На стенде должна существовать папка "Как юзать БЗ" в "База знаний тест"
    const editMode = new FolderEditMode(page);
    const confirmModal = new ConfirmModal(page);

    await test.step('enter edit mode and make changes', async () => {
      await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);
      await folderPage.enterEditMode();
      await editMode.fillShortDescriptionRu('Изменённое описание для автотеста проверки навигации - 123.');
    });

    await test.step('try to navigate away - dismiss modal', async () => {
      await folderPage.clickTreeNode('База знаний тест');
      await confirmModal.expectVisible();
      await confirmModal.clickClose();
      await confirmModal.expectHidden();
      await expect(folderPage.header).toContainText('Как юзать БЗ');
      await expect(folderPage.editMode).toBeVisible();
    });
  });

  test('unsaved changes - save fails, stay on page', async ({ page }) => {
    // FOR_USER: На стенде должна существовать папка "Как юзать БЗ" в "База знаний тест"
    const editMode = new FolderEditMode(page);
    const confirmModal = new ConfirmModal(page);

    await test.step('enter edit mode and make changes', async () => {
      await folderPage.navigateToTreePath(['База знаний тест', 'Как юзать БЗ']);
      await folderPage.enterEditMode();
      await editMode.fillShortDescriptionRu('Изменённое описание для автотеста проверки навигации - 123.');
    });

    await test.step('mock error, try to navigate and save', async () => {
      await folderPage.mockUpdateServerError();
      await folderPage.clickTreeNode('База знаний тест');
      await confirmModal.expectVisible();
      await confirmModal.clickSave();
      await confirmModal.expectHidden();
      await expect(folderPage.header).toContainText('Как юзать БЗ');
      await expect(folderPage.editMode).toBeVisible();
      await expectScreenshot({ page, name: 'folder-unsaved-changes-save-failed' });
    });
  });
});
