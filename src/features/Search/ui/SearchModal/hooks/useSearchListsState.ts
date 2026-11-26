import { FeatureFlag, useFeatureFlag } from 'entities/user';

import { useHistoryItems, useSearchStore } from '../../../model';

const isEmptyResult = (items: unknown[] | null): boolean => items !== null && items.length === 0;

const isSliceActive = (slice: { isLoading: boolean; items: unknown[] | null; error: unknown }): boolean =>
  slice.isLoading || slice.items !== null || slice.error !== null;

export const useSearchListsState = () => {
  const historyItems = useHistoryItems();
  const { value, results, aiSearch } = useSearchStore();
  const isSearchOnTypeEnabled = useFeatureFlag(FeatureFlag.USE_SEARCH_ON_TYPE);

  const hasSearchStarted = isSliceActive(results);
  const showInitialEmpty =
    historyItems.length === 0 && (value.length === 0 || (!isSearchOnTypeEnabled && !hasSearchStarted));

  const isRegularEmpty = !results.isLoading && isEmptyResult(results.items);
  const isAiDoneEmpty = !aiSearch.isLoading && isEmptyResult(aiSearch.items);
  const isAiDoneError = !aiSearch.isLoading && aiSearch.error !== null;

  const showUnifiedEmptyState = value.length > 0 && isRegularEmpty && (isAiDoneEmpty || isAiDoneError);

  const isAiSearchActive = isSliceActive(aiSearch);
  const showAiSearch = !showUnifiedEmptyState && isAiSearchActive;

  const showSearch = value.length > 0 && isSliceActive(results);
  const hasSearchResults = results.items !== null && results.items.length > 0;
  const showSearchList =
    !showUnifiedEmptyState && showSearch && (!isSearchOnTypeEnabled || !isAiSearchActive || hasSearchResults);

  const showHistory = !showSearch && historyItems.length > 0;

  return {
    showInitialEmpty,
    showUnifiedEmptyState,
    showAiSearch,
    showSearchList,
    showHistory,
    historyItems,
    results,
    aiSearch,
  };
};
