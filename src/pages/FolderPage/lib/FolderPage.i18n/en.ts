export const en = {
  save: 'Save',
  cancel: 'Cancel',
  editContent: 'Edit content',
  addContent: 'Add content',
  deleteFolder: 'Delete folder',

  folder: 'Folder',
  question: 'Question',
  addFolder: 'Add a folder',
  addQuestion: 'Add a question',
  requiredField: 'Fill in the field',
  name: 'Name',
  internalResolution: 'Internal information',
  description: 'For the user',
  shortDescription: 'Short description on the portal',
  translate: 'Translate',
  updateFolderSuccessToastTitle: 'You have updated "{{name}}"',

  emptyPlaceholder: "There's nothing here yet",

  unsavedChangesTitle: 'Save changes?',
  unsavedChangesDescription:
    'There are changes you have not saved. If you navigate to another page, they will be lost and you will have to rewrite them',
  unsavedChangesSubmit: 'Save',
  unsavedChangesCancel: "Don't save",

  updateFolderErrorTitle: 'Failed to update folder',
  updateFolderErrorDescription: 'An error occurred while updating the folder, please try again later.',

  lowerLimitDescriptionLengthError: 'Minimum {{length}} characters',
  upperLimitDescriptionLengthError: 'Maximum {{length}} characters',

  childListAriaLabel: 'Child items list',
} as const;
