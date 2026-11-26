import { LocalStorageService } from '@yandex-infradev/shared/LocalStorageService';

import { APP_NAME } from 'shared/constants/environment';

import { INITIAL_WIDTH } from './constants';

export type TAnswerDrawerStore = {
  width: number;
};

export const answerDrawerStore = new LocalStorageService<TAnswerDrawerStore>({
  appName: APP_NAME,
  id: 'answer-drawer-store',
  version: 1,
  initialState: {
    width: INITIAL_WIDTH,
  },
});
