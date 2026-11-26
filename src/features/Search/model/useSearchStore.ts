import { createGetAbortSignal } from '@yandex-infradev/shared/api';
import { isCancel } from 'axios';
import debounce from 'lodash-es/debounce';

import { useContentFilterStore } from 'entities/contentFilter';
import { FeatureFlag, UserSettings, getUserSetting, isFeatureFlagEnabled } from 'entities/user';
import { rum } from 'shared/lib/rum';
import { createStore } from 'shared/lib/zustand';

import { SearchEntityType, api } from '../api';

import { type TSearchState } from './types';

const { getAbortSignal, abortControllers } = createGetAbortSignal();

const AI_SEARCH_SIGNAL_KEY = 'AI_SEARCH_SIGNAL_KEY';

export const initialState: TSearchState = {
  value: '',
  results: { items: null, isLoading: false, error: null },
  aiSearch: { items: null, isLoading: false, error: null },
  entityType: null,
};

export const useSearchStore = createStore(initialState, (setState, getState, store) => {
  const executeSearch = async () => {
    const signal = getAbortSignal('runSearch');
    const { value, entityType } = getState();
    const searchValue = value.trim();

    if (!searchValue) {
      setState((state) => {
        state.results.items = null;
        state.results.isLoading = false;
        state.results.error = null;
      });

      return;
    }

    try {
      const isSearchV2Enabled = isFeatureFlagEnabled(FeatureFlag.USE_SEARCH_V2);
      const useMatchedWords = isFeatureFlagEnabled(FeatureFlag.USE_SEARCH_MATCHED_WORDS);
      const makeSearch = isSearchV2Enabled ? api.runSearchV2 : api.runSearch;
      const searchConfig = getUserSetting(UserSettings.SEARCH_CONFIG) ?? undefined;

      const items = await makeSearch({
        type: entityType,
        search: searchValue,
        login: useContentFilterStore.getState().user?.login,
        signal,
        searchConfig,
        useMatchedWords,
      });

      setState((state) => {
        state.results.items = items;
        state.results.isLoading = false;
      });
    } catch (error) {
      if (isCancel(error)) {
        return;
      }

      rum.logError({ error, block: 'features.Search.model.useSearchStore.runSearch' });
      setState((state) => {
        state.results.items = null;
        state.results.error = error;
        state.results.isLoading = false;
      });
    }
  };

  const makeSearchRequest = debounce(executeSearch, 200);

  const resetAiSearch = () => {
    abortControllers[AI_SEARCH_SIGNAL_KEY]?.abort();
    setState({ aiSearch: store.getInitialState().aiSearch });
  };

  const runSearch = () => {
    setState((state) => {
      state.results.items = null;
      state.results.isLoading = true;
      state.results.error = null;
    });
    makeSearchRequest();
  };

  const runSearchImmediate = () => {
    makeSearchRequest.cancel();
    setState((state) => {
      state.results.items = null;
      state.results.isLoading = true;
      state.results.error = null;
    });
    executeSearch();
  };

  const runAiSearch = async () => {
    const signal = getAbortSignal(AI_SEARCH_SIGNAL_KEY);

    setState((state) => {
      state.aiSearch.items = null;
      state.aiSearch.isLoading = true;
      state.aiSearch.error = null;
    });

    try {
      const { value, entityType } = getState();
      const isSearchV2Enabled = isFeatureFlagEnabled(FeatureFlag.USE_SEARCH_V2);
      const aiSearchConfig = getUserSetting(UserSettings.AI_SEARCH_CONFIG) ?? undefined;
      const items = await api.runAiSearch({
        search: value,
        login: useContentFilterStore.getState().user?.login,
        type: isSearchV2Enabled ? entityType : SearchEntityType.QUESTION,
        signal,
        aiSearchConfig,
      });

      setState((state) => {
        state.aiSearch.items = items;
        state.aiSearch.isLoading = false;
      });
    } catch (error) {
      if (isCancel(error)) {
        setState((state) => {
          state.aiSearch.isLoading = false;
        });

        return;
      }

      rum.logError({ error, block: 'features.Search.model.useSearchStore.runAiSearch' });
      setState((state) => {
        state.aiSearch.error = error;
        state.aiSearch.isLoading = false;
      });
    }
  };

  const setValue = (value: string) => {
    const prevTrimmed = getState().value.trim();
    const nextTrimmed = value.trim();
    const isValueChanged = nextTrimmed !== prevTrimmed;

    resetAiSearch();
    setState({ value });

    if (!nextTrimmed) {
      makeSearchRequest.cancel();
      setState((state) => {
        state.results.items = null;
        state.results.isLoading = false;
        state.results.error = null;
      });
    } else if (isFeatureFlagEnabled(FeatureFlag.USE_SEARCH_ON_TYPE) && isValueChanged) {
      runSearch();
    }
  };

  const setEntityType = (entityType: SearchEntityType | null) => {
    resetAiSearch();
    setState({ entityType });
    runSearch();
  };

  const reset = () => {
    makeSearchRequest.cancel();
    setState(store.getInitialState());
  };

  return {
    setEntityType,
    setValue,
    runSearch,
    runSearchImmediate,
    runAiSearch,
    reset,
  };
});

const { setValue, setEntityType, runSearch, runSearchImmediate, runAiSearch, reset } = useSearchStore.getState();

export const searchModel = {
  setValue,
  setEntityType,
  runSearch,
  runSearchImmediate,
  runAiSearch,
  reset,
};
