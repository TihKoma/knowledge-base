import { AnswerType } from 'entities/question';
import { ReviewStatus } from 'shared/types';

export const ru = {
  name: 'Название',
  internalResolution: 'Внутренняя информация',
  description: 'Для пользователя',
  responseTemplate: 'Шаблон ответа',

  save: 'Сохранить',
  cancel: 'Отменить',
  delete: 'Удалить',
  translate: 'Автоперевод',
  requiredField: 'Это поле обязательно для заполнения',

  answers: 'Ответы',
  answer: 'Ответ',
  matchedByContentFilter: 'Совпадает с фильтром контента:',
  otherAnswers: 'Остальные ответы:',
  emptyHive: 'Пустой сот',
  emptyNoMatches: 'Нет подходящих ответов по фильтру контента',
  emptyNoOthers: 'Больше ответов нет',
  emptyNoAnswers: 'Добавьте ответы, чтобы знания начали работать',

  legalEntity: 'Юрлицо',
  businessUnit: 'Подразделение',

  updateQuestionSuccessToastTitle: 'Вы изменили «{{name}}»',

  all: 'Все',

  addFolderTitle: 'Добавить папку',
  addFolderDescription: 'Вы можете прикрепить вопрос к нескольким папкам',

  removeFolderTitle: 'Удалить вопрос из папки?',
  removeFolderDescription: 'Он останется в Базе знаний, но пропадёт из папки «{{name}}»',

  emptyPlaceholder: 'Здесь пока ничего нет',

  editContent: 'Редактировать контент',
  deleteQuestion: 'Удалить вопрос',

  unsavedChangesTitle: 'Сохранить изменения?',
  unsavedChangesDescription:
    'Есть изменения, которые вы не сохранили. При переходе на другую страницу они потеряются, и придётся писать заново',
  unsavedChangesSubmit: 'Сохранить',
  unsavedChangesCancel: 'Не сохранять',

  updateQuestionErrorTitle: 'Не удалось обновить вопрос',
  updateQuestionErrorDescription: 'Во время обновления вопроса произошла ошибка, повторите попытку позже.',

  addFolderError: 'Не удалось добавить папку.',

  foldersListTitle: 'В каких папках находится',
  addToFolder: 'Добавить',

  copyAnswer: 'Скопировать ответ',
  details: 'Подробнее',
  macros: 'Макросы',
  openInDrawer: 'Открыть в шторке',
  expandAnswer: 'Раскрыть ответ',
  collapseAnswer: 'Свернуть ответ',

  [AnswerType.QuickAnswer]: 'Шаблон',
  [AnswerType.NotApplicable]: 'Неприменимо',

  [ReviewStatus.ACTUAL]: 'Актуально',
  [ReviewStatus.NEED_REVIEW]: 'Требует пересмотра',
  [ReviewStatus.NOT_RELEVANT]: 'Устарело',
  [ReviewStatus.DRAFT]: 'Черновик',
} as const;
