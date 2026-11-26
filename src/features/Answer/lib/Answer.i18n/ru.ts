import { AnswerType } from 'entities/question';

export const ru = {
  save: 'Сохранить',
  cancel: 'Отменить',

  createAnswer: 'Создать новый ответ',
  editAnswer: 'Редактировать ответ',
  deleteAnswer: 'Удалить ответ',
  close: 'Закрыть',
  expandFullscreen: 'Развернуть на весь экран',
  collapseFullscreen: 'Свернуть',

  createAnswerSuccessToastTitle: 'Ответ создан',
  updateAnswerSuccessToastTitle: 'Ответ изменен',

  legalEntity: 'Юрлицо',
  subdivision: 'Подразделение',
  answerAlreadyExists: 'ответ уже есть',
  answerType: 'Тип ответа',
  status: 'Статус',
  editorStaffName: 'Редактор',
  reviewPeriod: 'Срок пересмотра',
  expertStaffName: 'Эксперт',
  macros: 'Макросы',
  integrations: 'Интеграции',
  internalResolution: 'Внутренняя информация',
  responseTemplateRu: 'Текст шаблона',
  responseTemplateRuPlaceholder: 'Начните писать текст',
  responseTemplateEn: 'Перевод текста шаблона',
  responseTemplateEnPlaceholder: 'Начните писать текст или используйте автоперевод',
  copy: 'Скопировать шаблон',
  helpyIntegration: 'Портал Helpy',
  aiAgentIntegration: 'AI Агент',

  [AnswerType.QuickAnswer]: 'Шаблон',
  [AnswerType.NotApplicable]: 'Неприменимо',

  reviewPeriodEvery_one: 'Каждый',
  reviewPeriodEvery_few: 'Каждые',
  reviewPeriodEvery_many: 'Каждые',

  reviewPeriodDay_one: 'день',
  reviewPeriodDay_few: 'дня',
  reviewPeriodDay_many: 'дней',
  reviewPeriodMonth_one: 'месяц',
  reviewPeriodMonth_few: 'месяца',
  reviewPeriodMonth_many: 'месяцев',
  reviewPeriodYear_one: 'год',
  reviewPeriodYear_few: 'года',
  reviewPeriodYear_many: 'лет',

  reviewDaysRemaining_one: 'Осталось {{count}} дн.',
  reviewDaysRemaining_few: 'Осталось {{count}} дн.',
  reviewDaysRemaining_many: 'Осталось {{count}} дн.',
  resetTimerTooltip: 'Сбросить таймер',

  all: 'Все',
  startTypingPlaceholder: 'Начните вводить',
  startTypingStaffUserPlaceholder: 'Начните вводить ник со стаффа',

  detailsDisclosureTitle: 'Детали',

  requiredField: 'Это поле обязательно для заполнения',

  unsavedChangesTitle: 'Сохранить изменения?',
  unsavedChangesDescription:
    'Есть изменения, которые вы не сохранили. Если вы закроете форму, они потеряются, и придётся писать заново',
  unsavedChangesSubmit: 'Сохранить',
  unsavedChangesCancel: 'Не сохранять',

  createAnswerErrorTitle: 'Не удалось создать ответ',
  createAnswerErrorDescription: 'Во время создания ответа произошла ошибка, повторите попытку позже.',

  updateAnswerErrorTitle: 'Не удалось обновить ответ',
  updateAnswerErrorDescription: 'Во время обновления ответа произошла ошибка, повторите попытку позже.',

  translate: 'Автоперевод',

  deleteAnswerSuccessToastTitle: 'Чистота! Вы удалили ответ',
  deleteAnswerErrorToastTitle: 'Не удалось удалить ответ',
  deleteAnswerErrorToastDescription: 'Во время удаления произошла ошибка',

  resetTimerErrorTitle: 'Не удалось сбросить таймер',
  resetTimerErrorDescription: 'Во время сброса таймера произошла ошибка, повторите попытку позже.',

  deleteAnswerModalTitle: 'Удалить ответ?',
  deleteAnswerModalBody: 'Вы не сможете его восстановить',
  deleteAnswerModalAgree: 'Да',
  deleteAnswerModalDisagree: 'Нет',
} as const;
