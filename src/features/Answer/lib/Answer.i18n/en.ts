import { AnswerType } from 'entities/question';

export const en = {
  save: 'Save',
  cancel: 'Cancel',

  createAnswer: 'Create a new answer',
  editAnswer: 'Update answer',
  deleteAnswer: 'Delete answer',
  close: 'Close',
  expandFullscreen: 'Expand to fullscreen',
  collapseFullscreen: 'Collapse',

  createAnswerSuccessToastTitle: 'Answer created',
  updateAnswerSuccessToastTitle: 'Answer updated',

  legalEntity: 'Legal entity',
  subdivision: 'Business unit',
  answerAlreadyExists: 'answer already exists',
  answerType: 'Answer type',
  status: 'Status',
  editorStaffName: 'Editor',
  reviewPeriod: 'Review period',
  expertStaffName: 'Expert',
  macros: 'Macros',
  integrations: 'Integrations',
  internalResolution: 'Internal information',
  responseTemplateRu: 'Template text',
  responseTemplateRuPlaceholder: 'Start typing text',
  responseTemplateEn: 'Translation of the template text',
  responseTemplateEnPlaceholder: 'Start typing text or use auto-translate',
  copy: 'Copy template',
  helpyIntegration: 'Helpy portal',
  aiAgentIntegration: 'AI Agent',

  [AnswerType.QuickAnswer]: 'Template',
  [AnswerType.NotApplicable]: 'Not applicable',

  reviewPeriodEvery: 'Every',

  reviewPeriodDay_one: 'day',
  reviewPeriodDay_few: 'days',
  reviewPeriodDay_many: 'days',
  reviewPeriodMonth_one: 'month',
  reviewPeriodMonth_few: 'months',
  reviewPeriodMonth_many: 'months',
  reviewPeriodYear_one: 'year',
  reviewPeriodYear_few: 'years',
  reviewPeriodYear_many: 'years',

  reviewDaysRemaining_one: '{{count}} day remaining',
  reviewDaysRemaining_other: '{{count}} days remaining',
  resetTimerTooltip: 'Reset timer',

  all: 'All',
  startTypingPlaceholder: 'Start typing',
  startTypingStaffUserPlaceholder: 'Start entering a nickname from staff',

  detailsDisclosureTitle: 'Details',

  requiredField: 'This is a required field',

  unsavedChangesTitle: 'Save changes?',
  unsavedChangesDescription:
    "There are changes that you haven't saved. If you close the form, they will be lost and you will have to write again",
  unsavedChangesSubmit: 'Save',
  unsavedChangesCancel: "Don't save",

  createAnswerErrorTitle: 'Failed to create answer',
  createAnswerErrorDescription: 'An error occurred while creating the answer, please try again later.',

  updateAnswerErrorTitle: 'Failed to update answer',
  updateAnswerErrorDescription: 'An error occurred while updating the answer, please try again later.',

  translate: 'Translate',

  deleteAnswerSuccessToastTitle: "It's Clean! You have deleted answer",
  deleteAnswerErrorToastTitle: "Answer didn't delete",
  deleteAnswerErrorToastDescription: 'An error occurred during the deletion',

  resetTimerErrorTitle: 'Failed to reset timer',
  resetTimerErrorDescription: 'An error occurred while resetting the timer, please try again later.',

  deleteAnswerModalTitle: 'Delete the answer?',
  deleteAnswerModalBody: 'You will not be able to restore it',
  deleteAnswerModalAgree: 'Yes',
  deleteAnswerModalDisagree: 'No',
} as const;
