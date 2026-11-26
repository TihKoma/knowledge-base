import { AnswerType } from 'entities/question';
import { ReviewStatus } from 'shared/types';

export const en = {
  name: 'Name',
  internalResolution: 'Internal information',
  description: 'For the user',
  responseTemplate: 'Response template',

  save: 'Save',
  cancel: 'Cancel',
  delete: 'Delete',
  translate: 'Translate',
  requiredField: 'This is a required field',

  answer: 'Answer',
  answers: 'Answers',
  matchedByContentFilter: 'Matches content filter:',
  otherAnswers: 'Other answers:',
  emptyHive: 'Empty comb',
  emptyNoMatches: 'No answers match the content filter',
  emptyNoOthers: 'No more answers',
  emptyNoAnswers: 'Add the answers so that the knowledge starts working',

  legalEntity: 'Legal entity',
  businessUnit: 'Business unit',

  updateQuestionSuccessToastTitle: 'You updated «{{name}}»',
  all: 'All',

  addFolderTitle: 'Add Folder',
  addFolderDescription: 'You can attach a question to multiple folders',

  removeFolderTitle: 'Delete a question from a folder?',
  removeFolderDescription: 'It will remain in Knowledge base, but will disappear from the folder "{{name}}"',

  emptyPlaceholder: "There's nothing here yet",

  editContent: 'Edit content',
  deleteQuestion: 'Delete question',

  unsavedChangesTitle: 'Save changes?',
  unsavedChangesDescription:
    'There are changes you have not saved. If you navigate to another page, they will be lost and you will have to rewrite them',
  unsavedChangesSubmit: 'Save',
  unsavedChangesCancel: "Don't save",

  updateQuestionErrorTitle: 'Failed to update question',
  updateQuestionErrorDescription: 'An error occurred while updating the question, please try again later.',

  addFolderError: 'Failed to add folder.',
  foldersListTitle: 'In which folders is located',
  addToFolder: 'Add to folder',

  copyAnswer: 'Copy answer',
  details: 'Details',
  macros: 'Macros',
  openInDrawer: 'Open in drawer',
  expandAnswer: 'Expand answer',
  collapseAnswer: 'Collapse answer',

  [AnswerType.QuickAnswer]: 'Template',
  [AnswerType.NotApplicable]: 'Not applicable',

  [ReviewStatus.ACTUAL]: 'Actual',
  [ReviewStatus.NEED_REVIEW]: 'Need review',
  [ReviewStatus.NOT_RELEVANT]: 'Outdated',
  [ReviewStatus.DRAFT]: 'Draft',
} as const;
