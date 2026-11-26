import { test } from '@playwright/test';
import { expectScreenshot } from '@yandex-infradev/playwright-helpers';

import { TEST_ROBOT_NAME } from '../constants';
import { useTestMode, withHar } from '../helpers';
import { ConfirmModal, QuestionPage } from '../pageObjects';

test.describe('Answers', () => {
  let questionPage: QuestionPage;

  test.beforeEach(async ({ page }, testInfo) => {
    questionPage = new QuestionPage(page);

    await withHar({ page, testInfo });
    await useTestMode(page);

    await page.clock.setFixedTime(new Date('2026-01-23T10:00:00.000Z'));
    await page.goto('/');
  });

  test('render question with single answer', async ({ page }) => {
    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ОДНИМ ответом']);

    await questionPage.expectAnswersCount(1);
    await questionPage.setViewportSizeToFitContent();
    await expectScreenshot({ page, name: 'question-with-single-answer' });
  });

  test('render question with multiple answers', async ({ page }) => {
    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ТРЕМЯ ответами']);

    await questionPage.expectAnswersCount(3);
    await questionPage.setViewportSizeToFitContent();
    await expectScreenshot({ page, name: 'question-with-multiple-answers' });
  });

  test('expand and collapse answer', async ({ page }) => {
    const answerItem = questionPage.getAnswerItem(1);

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ТРЕМЯ ответами']);
    await questionPage.setViewportSizeToFitContent();

    await answerItem.expectCollapsed();
    await expectScreenshot({ page, name: 'answer-collapsed' });

    await answerItem.expand();
    await questionPage.setViewportSizeToFitContent();

    await answerItem.expectExpanded();
    await answerItem.expectInternalResolutionVisible();
    await answerItem.expectMacrosVisible();
    await expectScreenshot({ page, name: 'answer-expanded' });

    await answerItem.collapse();
    await answerItem.expectCollapsed();
  });

  test('hover audience badge to show popover', async ({ page }) => {
    const answerItem = questionPage.getAnswerItem(1);

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ТРЕМЯ ответами']);
    await answerItem.expand();
    await questionPage.setViewportSizeToFitContent();
    await answerItem.hoverAudienceLabel('subdivision');

    await answerItem.expectPopoverVisible();
    await answerItem.expectPopoverContains([
      '10 Группа поддержки клиентов после запуска',
      '10 Группа поддержки клиентов после запуска (Поддержка бизнеса)',
      '10 группа развития клиентов SB Boost',
      '10 группа развития клиентов SB Boost (Поддержка бизнеса)',
      '10 Подгруппа второй линии пользователей (Поддержка бизнеса)',
      '10 Подгруппа операторов голосовой поддержки курьеров по тарифам Доставки (Поддержка бизнеса)',
      '10 Подгруппа первой линии пользователей (Поддержка бизнеса)',
    ]);
    await expectScreenshot({ page, name: 'audience-popover-subdivision' });
  });

  test('view answer in drawer', async ({ page }) => {
    const answerItem = questionPage.getAnswerItem(0);
    const drawer = questionPage.getAnswerDrawer();

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ТРЕМЯ ответами']);

    await answerItem.openInDrawer();

    await drawer.expectVisible();
    await drawer.expectViewMode();
    await questionPage.setViewportSizeToFitContent();
    await expectScreenshot({ page, name: 'answer-drawer-view-mode' });
  });

  test('toggle fullscreen in drawer', async ({ page }) => {
    const answerItem = questionPage.getAnswerItem(0);
    const drawer = questionPage.getAnswerDrawer();

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос с ТРЕМЯ ответами']);

    await answerItem.openInDrawer();
    await drawer.expectVisible();
    await drawer.expectNotFullscreen();

    await test.step('expand to fullscreen', async () => {
      await drawer.clickExpandFullscreen();
      await drawer.expectFullscreen();
      await questionPage.setViewportSizeToFitContent();
      await expectScreenshot({ page, name: 'answer-drawer-fullscreen' });
    });

    await test.step('collapse from fullscreen', async () => {
      await drawer.clickCollapseFullscreen();
      await drawer.expectNotFullscreen();
      await questionPage.setViewportSizeToFitContent();
      await expectScreenshot({ page, name: 'answer-drawer-collapsed-from-fullscreen' });
    });
  });

  test('empty page', async ({ page }) => {
    // перед записью har файла - удалить все ответы
    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для создания ответа']);
    await questionPage.expectEmptyState();
    await expectScreenshot({ page, name: 'empty-question-page' });
  });

  test('create answer', async ({ page }) => {
    const drawer = questionPage.getAnswerDrawer();

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для создания ответа']);

    await test.step('open create drawer', async () => {
      await questionPage.clickAddAnswerButton();
      await drawer.expectVisible();
      await drawer.expectEditMode();
      await questionPage.setViewportSizeToFitContent();
      await expectScreenshot({ page, name: 'create-answer-drawer-opened' });
    });

    await test.step('fill form and create answer', async () => {
      await drawer.fillResponseTemplateRu('Тестовый ответ RU');
      await drawer.fillResponseTemplateEn('Test answer EN');
      await drawer.selectEditors([TEST_ROBOT_NAME]);
      await drawer.selectExperts([TEST_ROBOT_NAME]);

      await expectScreenshot({ page, name: 'create-answer-filled-form' });

      await drawer.clickSaveButton();

      await drawer.expectHidden();
      await questionPage.expectAnswersCount(1);
      await expectScreenshot({ page, name: 'create-answer-filled-form-closed' });
    });
  });

  test('edit answer with validation errors', async ({ page }) => {
    const answerItem = questionPage.getAnswerItem(0);
    const drawer = questionPage.getAnswerDrawer();

    await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для создания ответа']);

    await answerItem.openInDrawer();
    await drawer.expectVisible();
    await drawer.clickEditButton();
    await drawer.expectEditMode();

    await drawer.fillResponseTemplateRu('');
    await drawer.fillResponseTemplateEn('');
    await drawer.clickSaveButton();
    await expectScreenshot({ page, name: 'edit-answer-required-field-error' });
  });

  (['NEED_REVIEW', 'NOT_RELEVANT', 'DRAFT', 'ACTUAL'] as const).forEach((status) => {
    test(`change answer status - ${status}`, async ({ page }) => {
      const answerItem = questionPage.getAnswerItem(0);
      const drawer = questionPage.getAnswerDrawer();

      await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для создания ответа']);

      await answerItem.openInDrawer();
      await drawer.expectVisible();

      await drawer.changeStatus(status);
      await expectScreenshot({ page, name: `answer-status-changed-to-${status}` });
    });
  });
});

test.describe('Answers', () => {
  let questionPage: QuestionPage;
  let confirmModal: ConfirmModal;

  test.beforeEach(async ({ page }, testInfo) => {
    questionPage = new QuestionPage(page);
    confirmModal = new ConfirmModal(page);

    await withHar({ page, testInfo });
    await useTestMode(page);

    await page.clock.setFixedTime(new Date('2026-01-23T10:00:00.000Z'));
    await page.goto('/');
  });

  test('save and close drawer via confirm modal', async ({ page }) => {
    // FOR_USER: На стенде должен существовать вопрос "Вопрос для создания ответа" в папке "Автотесты" с одним ответом
    const answerItem = questionPage.getAnswerItem(0);
    const drawer = questionPage.getAnswerDrawer();

    await test.step('open answer drawer and edit', async () => {
      await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для создания ответа']);
      await answerItem.openInDrawer();
      await drawer.expectVisible();
      await drawer.clickEditButton();
      await drawer.expectEditMode();
      await drawer.fillResponseTemplateRu('Изменённый текст ответа');
    });

    await test.step('close drawer - confirm modal appears', async () => {
      await drawer.clickClose();
      await confirmModal.expectVisible();
      await expectScreenshot({ page, name: 'answer-drawer-unsaved-changes-modal' });
    });

    await test.step('click save - saves and closes', async () => {
      await confirmModal.clickSave();
      await confirmModal.expectHidden();
      await drawer.expectHidden();
      await expectScreenshot({ page, name: 'answer-drawer-saved-via-confirm' });
    });
  });

  test('close drawer without saving via confirm modal', async () => {
    // FOR_USER: На стенде должен существовать вопрос "Вопрос для создания ответа" в папке "Автотесты" с одним ответом
    const answerItem = questionPage.getAnswerItem(0);
    const drawer = questionPage.getAnswerDrawer();

    await test.step('open answer drawer and edit', async () => {
      await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для создания ответа']);
      await answerItem.openInDrawer();
      await drawer.expectVisible();
      await drawer.clickEditButton();
      await drawer.expectEditMode();
      await drawer.fillResponseTemplateRu('Изменённый текст ответа - 123');
    });

    await test.step('close drawer - click dont save', async () => {
      await drawer.clickClose();
      await confirmModal.expectVisible();
      await confirmModal.clickDontSave();
      await confirmModal.expectHidden();
      await drawer.expectHidden();
    });
  });

  test('dismiss confirm modal - drawer stays open', async () => {
    // FOR_USER: На стенде должен существовать вопрос "Вопрос для создания ответа" в папке "Автотесты" с одним ответом
    const answerItem = questionPage.getAnswerItem(0);
    const drawer = questionPage.getAnswerDrawer();

    await test.step('open answer drawer and edit', async () => {
      await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для создания ответа']);
      await answerItem.openInDrawer();
      await drawer.expectVisible();
      await drawer.clickEditButton();
      await drawer.expectEditMode();
      await drawer.fillResponseTemplateRu('Изменённый текст ответа - 123');
    });

    await test.step('close drawer - dismiss confirm modal', async () => {
      await drawer.clickClose();
      await confirmModal.expectVisible();
      await confirmModal.clickClose();
      await confirmModal.expectHidden();
      await drawer.expectVisible();
      await drawer.expectEditMode();
    });
  });

  test('save fails - drawer stays open', async ({ page }) => {
    // FOR_USER: На стенде должен существовать вопрос "Вопрос для создания ответа" в папке "Автотесты" с одним ответом
    const answerItem = questionPage.getAnswerItem(0);
    const drawer = questionPage.getAnswerDrawer();

    await test.step('open answer drawer and edit', async () => {
      await questionPage.navigateToQuestionByPath(['База знаний тест', 'Автотесты', 'Вопрос для создания ответа']);
      await answerItem.openInDrawer();
      await drawer.expectVisible();
      await drawer.clickEditButton();
      await drawer.expectEditMode();
      await drawer.fillResponseTemplateRu('Изменённый текст ответа');
    });

    await test.step('mock server error and try to save via confirm', async () => {
      await drawer.mockUpdateServerError();
      await drawer.clickClose();
      await confirmModal.expectVisible();
      await confirmModal.clickSave();
      await confirmModal.expectHidden();
      await drawer.expectVisible();
      await drawer.expectEditMode();
      await expectScreenshot({ page, name: 'answer-drawer-save-failed-on-close' });
    });
  });
});

test.describe('Answers', () => {
  test('navigate to question by direct link', async ({ page }, testInfo) => {
    const ANSWER_URL =
      '/question/bfc618a3-a324-45e1-bc07-65f17b03ee81/?answer=5c6042f5-3c97-4b91-a59c-45f8d879187f&parent_id=0d0ee695-4f5c-4c17-99ba-b76b65c4b432';
    const questionPage = new QuestionPage(page);

    await withHar({ page, testInfo });
    await useTestMode(page);

    await page.clock.setFixedTime(new Date('2026-01-23T10:00:00.000Z'));
    await page.goto(ANSWER_URL);

    await questionPage.getAnswerDrawer().expectVisible();
    await questionPage.setViewportSizeToFitContent();

    await expectScreenshot({ page, name: 'direct-navigation-to-question' });
  });
});
