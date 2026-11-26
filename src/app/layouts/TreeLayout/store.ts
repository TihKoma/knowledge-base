import { LocalStorageService } from '@yandex-infradev/shared/LocalStorageService';

import { APP_NAME } from 'shared/constants/environment';

import { LEFT_SIDE_MIN_SIZE } from './constants';

type TTreeLayoutState = {
  leftSideSize?: number;
  leftSidebarCollapsed: boolean;
};

export const treeLayoutStore = new LocalStorageService<TTreeLayoutState>({
  appName: APP_NAME,
  version: 1,
  id: 'tree-layout-store',
  initialState: {
    leftSideSize: LEFT_SIDE_MIN_SIZE,
    leftSidebarCollapsed: false,
  },
});
