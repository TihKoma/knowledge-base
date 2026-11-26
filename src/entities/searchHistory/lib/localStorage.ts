import { LocalStorageService } from '@yandex-infradev/shared/LocalStorageService';

import { APP_NAME } from 'shared/constants/environment';

import { type TSearchHistoryItem } from '../model';

type TSearchHistoryLocalStorageState = {
  items: TSearchHistoryItem[];
};

export const searchHistoryLocalStorage = new LocalStorageService<TSearchHistoryLocalStorageState>({
  id: 'search-history',
  appName: APP_NAME,
  version: 1,
  initialState: { items: [] },
});
