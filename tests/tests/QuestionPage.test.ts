import { expect, test } from '@playwright/test';
import { expectScreenshot } from '@yandex-infradev/playwright-helpers';

import { useTestMode, withHar } from '../helpers';
import { ConfirmModal, QuestionPage } from '../pageObjects';

test.describe('QuestionPage', () => {
  let questionPage: QuestionPage;

  test.beforeEach(async ({ page }, testInfo) => {
    await withHar({ page, testInfo });
    await useTestMode(page);
    await page.clock.setFixedTime(new Date('2026-01-23T10:00:00.000Z'));
    questionPage = new QuestionPage(page);
    await page.goto('/');
  });

  test('render preview', async ({ page }) => {
    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ОДНИМ ответом']);

    await expect(questionPage.content).toBeVisible();
    await questionPage.setViewportSizeToFitContent();
    await expectScreenshot({ page, name: 'question-page-preview' });
  });

  test('render edit mode', async ({ page }) => {
    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ОДНИМ ответом']);
    await questionPage.enterEditMode();

    await questionPage.expectEditMode();
    await questionPage.setViewportSizeToFitContent();
    await expectScreenshot({ page, name: 'question-page-edit-mode' });
  });

  test('toggle edit mode', async () => {
    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ОДНИМ ответом']);

    await questionPage.expectPreviewMode();

    await questionPage.enterEditMode();
    await questionPage.expectEditMode();

    await questionPage.cancelChanges();
    await questionPage.expectPreviewMode();
  });

  test('toggle preview language', async ({ page }) => {
    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ОДНИМ ответом']);

    await questionPage.setViewportSizeToFitContent();

    await questionPage.togglePreviewLanguage('EN');
    await expect(questionPage.content).toBeVisible();
    await expectScreenshot({ page, name: 'question-page-preview-en' });

    await questionPage.togglePreviewLanguage('RU');
    await expect(questionPage.content).toBeVisible();
    await expectScreenshot({ page, name: 'question-page-preview-ru' });
  });

  test('save button disabled when form is clean', async () => {
    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ОДНИМ ответом']);
    await questionPage.enterEditMode();

    await questionPage.expectSaveButtonDisabled();
  });

  test('question editing flow', async ({ page }) => {
    const editMode = questionPage.getEditMode();

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для редактирования']);

    await test.step('enter edit mode and fill form', async () => {
      await questionPage.enterEditMode();
      await questionPage.expectEditMode();

      await editMode.fillNameRu('Обновленный вопрос для редактирования');
      await editMode.fillInternalResolution('Внутренняя информация для автотеста');
      await editMode.fillDescriptionRu('Описание вопроса для пользователя RU');

      await questionPage.setViewportSizeToFitContent();
      await expectScreenshot({ page, name: 'question-editing-form-filled', fullPage: true });
    });

    await test.step('auto translate', async () => {
      await editMode.clickAutoTranslate();
      await questionPage.setViewportSizeToFitContent();
      await expectScreenshot({ page, name: 'question-editing-form-translated', fullPage: true });
    });

    await test.step('save changes', async () => {
      await questionPage.expectSaveButtonEnabled();
      await questionPage.saveChanges();
      await questionPage.waitForSaveComplete();
      await questionPage.setViewportSizeToFitContent();
      await expectScreenshot({ page, name: 'question-saved-preview-ru' });
    });

    await test.step('verify EN preview', async () => {
      await questionPage.togglePreviewLanguage('EN');
      await questionPage.setViewportSizeToFitContent();
      await expectScreenshot({ page, name: 'question-saved-preview-en' });
    });
  });

  test('question folder linking flow', async ({ page }) => {
    const foldersList = questionPage.getFoldersList();
    const FOLDER_TO_ADD = 'Как юзать БЗ';

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для редактирования']);

    await test.step('enter edit mode and verify initial folders', async () => {
      await questionPage.enterEditMode();
      await questionPage.expectEditMode();
      await foldersList.expectFolderVisible('Автотесты');
    });

    await test.step('open add folder dialog', async () => {
      await foldersList.clickAddFolder();
      await foldersList.expectAddFolderDialogVisible();
      await expectScreenshot({ page, name: 'question-add-folder-dialog' });
    });

    await test.step('link question to folder', async () => {
      await foldersList.selectFolderInDialog(FOLDER_TO_ADD);
      await foldersList.submitAddFolder();
      await foldersList.expectAddFolderDialogHidden();
      await foldersList.expectFolderVisible('Автотесты');
      await foldersList.expectFolderVisible(FOLDER_TO_ADD);
      await questionPage.setViewportSizeToFitContent();
      await expectScreenshot({ page, name: 'question-folder-linked' });
    });

    await test.step('open remove folder confirmation', async () => {
      await foldersList.clickRemoveFolder(FOLDER_TO_ADD);
      await foldersList.expectRemoveFolderDialogVisible();
      await expectScreenshot({ page, name: 'question-remove-folder-dialog' });
    });

    await test.step('unlink question from folder', async () => {
      await foldersList.confirmRemoveFolder();
      await foldersList.expectRemoveFolderDialogHidden();
      await foldersList.expectFolderVisible('Автотесты');
      await foldersList.expectFolderHidden(FOLDER_TO_ADD);
      await questionPage.setViewportSizeToFitContent();
      await expectScreenshot({ page, name: 'question-folder-unlinked' });
    });
  });

  test('edit mode validation - required fields', async ({ page }) => {
    const editMode = questionPage.getEditMode();

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ОДНИМ ответом']);
    await questionPage.enterEditMode();

    await editMode.clearNameRu();
    await editMode.clearNameEn();

    await questionPage.saveChanges();

    await questionPage.setViewportSizeToFitContent();
    await expectScreenshot({ page, name: 'question-edit-validation-errors' });
  });

  test('add folder - required field validation', async ({ page }) => {
    const foldersList = questionPage.getFoldersList();

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для редактирования']);
    await questionPage.enterEditMode();

    await foldersList.clickAddFolder();
    await foldersList.expectAddFolderDialogVisible();

    await foldersList.submitAddFolder();

    await expectScreenshot({ page, name: 'add-folder-required-field-error' });
  });

  test('add folder - API validation error', async ({ page }) => {
    /*
     * Проверяем, что ошибка валидации с сервера (поле questionId) корректно
     * отображается на поле folderId в форме — благодаря патчингу в addFolder()
     */
    const foldersList = questionPage.getFoldersList();
    const FOLDER_TO_ADD = 'Автотесты';

    await questionPage.navigateToQuestionByPath(['База знаний тест', FOLDER_TO_ADD, 'Вопрос для редактирования']);
    await questionPage.enterEditMode();

    await foldersList.clickAddFolder();
    await foldersList.selectFolderInDialog(FOLDER_TO_ADD);
    await foldersList.submitAddFolder();

    await foldersList.expectAddFolderDialogVisible();
    await expectScreenshot({ page, name: 'add-folder-api-validation-error' });
  });

  test('add folder - server error', async ({ page }) => {
    const foldersList = questionPage.getFoldersList();
    const FOLDER_TO_ADD = 'Как юзать БЗ';

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для редактирования']);
    await questionPage.enterEditMode();

    await foldersList.clickAddFolder();
    await foldersList.selectFolderInDialog(FOLDER_TO_ADD);
    await foldersList.mockLinkApiServerError();
    await foldersList.submitAddFolder();

    await expect(questionPage.toast).toContainText('Не удалось добавить папку.');
    await expectScreenshot({ page, name: 'add-folder-server-error' });
  });

  test('unsaved changes - save and navigate', async ({ page }) => {
    // FOR_USER: На стенде должен существовать вопрос "Вопрос для редактирования" в папке "Автотесты"
    const editMode = questionPage.getEditMode();
    const confirmModal = new ConfirmModal(page);

    await test.step('enter edit mode and make changes', async () => {
      await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для редактирования']);
      await questionPage.enterEditMode();
      await editMode.fillDescriptionRu('Изменённое описание для автотеста навигации');
    });

    await test.step('try to navigate away', async () => {
      await questionPage.clickTreeNode('Автотесты');
      await confirmModal.expectVisible();
      await expectScreenshot({ page, name: 'question-unsaved-changes-modal' });
    });

    await test.step('click save - saves and navigates', async () => {
      await confirmModal.clickSave();
      await confirmModal.expectHidden();
      await expect(page.getByTestId('folderPage.header')).toContainText('Автотесты');
    });
  });

  test('unsaved changes - dont save and navigate', async ({ page }) => {
    // FOR_USER: На стенде должен существовать вопрос "Вопрос для редактирования" в папке "Автотесты"
    const editMode = questionPage.getEditMode();
    const confirmModal = new ConfirmModal(page);

    await test.step('enter edit mode and make changes', async () => {
      await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для редактирования']);
      await questionPage.enterEditMode();
      await editMode.fillDescriptionRu('Изменённое описание для автотеста навигации - 123');
    });

    await test.step('try to navigate away - click dont save', async () => {
      await questionPage.clickTreeNode('Автотесты');
      await confirmModal.expectVisible();
      await confirmModal.clickDontSave();
      await confirmModal.expectHidden();
      await expect(page.getByTestId('folderPage.header')).toContainText('Автотесты');
    });
  });

  test('unsaved changes - dismiss modal and stay', async ({ page }) => {
    // FOR_USER: На стенде должен существовать вопрос "Обновленный вопрос для редактирования" в папке "Автотесты"
    const editMode = questionPage.getEditMode();
    const confirmModal = new ConfirmModal(page);

    await test.step('enter edit mode and make changes', async () => {
      await questionPage.navigateToQuestionByPath([
        'База знаний тест',
        'Автотесты',
        'Обновленный вопрос для редактирования',
      ]);
      await questionPage.enterEditMode();
      await editMode.fillDescriptionRu('Изменённое описание для автотеста навигации - 123');
    });

    await test.step('try to navigate away - dismiss modal', async () => {
      await questionPage.clickTreeNode('Автотесты');
      await confirmModal.expectVisible();
      await confirmModal.clickClose();
      await confirmModal.expectHidden();
      await questionPage.expectEditMode();
      await expect(questionPage.header).toContainText('Обновленный вопрос для редактирования');
    });
  });

  test('unsaved changes - save fails, stay on page', async ({ page }) => {
    // FOR_USER: На стенде должен существовать вопрос "Обновленный вопрос для редактирования" в папке "Автотесты"
    const editMode = questionPage.getEditMode();
    const confirmModal = new ConfirmModal(page);

    await test.step('enter edit mode and make changes', async () => {
      await questionPage.navigateToQuestionByPath([
        'База знаний тест',
        'Автотесты',
        'Обновленный вопрос для редактирования',
      ]);
      await questionPage.enterEditMode();
      await editMode.fillDescriptionRu('Изменённое описание для автотеста навигации - 123');
    });

    await test.step('mock error, try to navigate and save', async () => {
      await questionPage.mockUpdateServerError();
      await questionPage.clickTreeNode('Автотесты');
      await confirmModal.expectVisible();
      await confirmModal.clickSave();
      await confirmModal.expectHidden();
      await questionPage.expectEditMode();
      await expect(questionPage.header).toContainText('Обновленный вопрос для редактирования');
      await expectScreenshot({ page, name: 'question-unsaved-changes-save-failed' });
    });
  });
});
