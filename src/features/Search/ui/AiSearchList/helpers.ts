import { getNextIdx } from '@yandex-infradev/shared/array';
import { useEffect, useState } from 'react';

import { CHANGE_INTERVAL } from './constants';

export enum SearchState {
  Loading = 'loading',
  Success = 'success',
  Error = 'error',
  Empty = 'empty',
}

type TGetSearchStateArgs = {
  isLoading: boolean;
  error: unknown | null;
  items: unknown[] | null;
};

export const getSearchState = ({ isLoading, error, items }: TGetSearchStateArgs): SearchState => {
  if (error) {
    return SearchState.Error;
  }

  if (items !== null && !isLoading) {
    return items.length === 0 ? SearchState.Empty : SearchState.Success;
  }

  return SearchState.Loading;
};

type TUseRotatingIndexArgs = {
  isActive: boolean;
  dataLength: number;
  intervalMs?: number;
};

export const useRotatingIndex = ({
  isActive,
  dataLength,
  intervalMs = CHANGE_INTERVAL,
}: TUseRotatingIndexArgs): number => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setIndex((prev) => getNextIdx(prev, dataLength));
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isActive, dataLength, intervalMs]);

  return index;
};
