import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useSearchHistoryStore } from 'entities/searchHistory';
import { isDefined } from 'shared/lib/isDefined';

import { type TSearchItemV2 } from '../api';

const EMPTY_MATCHED_IN: TSearchItemV2['matchedIn'] = { name: [], answer: [], internalResolution: [] };

export const useHistoryItems = () => {
  const [order, items] = useSearchHistoryStore(useShallow((s) => [s.order, s.items]));

  return useMemo<TSearchItemV2[]>(
    () =>
      order
        .map((id) => items[id])
        .filter(isDefined)
        .map((item) => ({
          ...item,
          answer: null,
          internalResolution: null,
          matchedIn: EMPTY_MATCHED_IN,
        })),
    [order, items],
  );
};
