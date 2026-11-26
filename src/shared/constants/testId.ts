import { generateTestIds } from '@yandex-infradev/shared/generateTestIds';

export const TEST_ID = generateTestIds({
  ids: {
    tree: {
      container: true,
      arrow: true,
    },
    layout: {
      sidebar: true,
      sidebarToggleButton: true,
      content: true,
    },
    folderPage: {
      header: true,
      content: true,
      skeleton: true,
      preview: true,
      editMode: true,
    },
    questionPage: {
      header: true,
      content: true,
      answer: true,
      answerLegalEntityLabel: true,
      answerSubdivisionLabel: true,
      audienceLabelPopup: true,
      foldersList: true,
      foldersListItem: true,
      reviewTimerControl: true,
    },
    contentFilter: {
      button: true,
      modal: true,
      searchInput: true,
      applyButton: true,
    },
    createFolderModal: true,
    createQuestionModal: true,
    answerDrawer: true,
    confirmModal: true,
    deleteAnswerModal: true,
    formField: true,
    maintenanceScreen: {
      container: true,
    },
  },
  allowedHosts: ['localhost', '127.0.0.1', 'kb.local.yandex-team.ru', 'kb-test.yandex-team.ru'],
});
