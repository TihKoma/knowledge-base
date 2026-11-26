import { useDebounceValue, useEvent } from '@yandex-infradev/shared/hooks';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { rum } from 'shared/lib/rum';
import { type TPaginatedResponse } from 'shared/types';

import { type TPaginationInfo, type TSuggestBaseValue } from '../types';

export type TUseGetOptions<T extends TSuggestBaseValue> = {
  search: string;
  fetchOptions: (search: string, page: number) => Promise<T[] | TPaginatedResponse<T>>;
  enableEmptySearch?: boolean;
  isActive?: boolean;
  debounceMs?: number;
  paginationStartIndex?: number;
};

export const useSearchOptions = <T extends TSuggestBaseValue>({
  search,
  fetchOptions,
  enableEmptySearch,
  isActive,
  debounceMs = 250,
  paginationStartIndex = 1,
}: TUseGetOptions<T>) => {
  const debouncedSearch = useDebounceValue(search, debounceMs);
  const [options, setOptions] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const memoizedFetchOptions = useEvent(fetchOptions);
  const [pagination, setPagination] = useState<TPaginationInfo | null>(null);
  const paginationId = useRef<string>(null);
  const isPaginationLoading = useRef(false);

  useLayoutEffect(() => {
    setIsTyping(debouncedSearch !== search);
  }, [debouncedSearch, search]);

  useLayoutEffect(() => {
    if (!isLoading && (options.length > 0 || error || (options.length === 0 && debouncedSearch.trim().length > 0))) {
      setIsTyping(false);
    }
  }, [isLoading, options.length, error, debouncedSearch]);

  useEffect(() => {
    let isCancelled = false;

    if (isActive && (debouncedSearch.trim().length > 0 || enableEmptySearch)) {
      (async () => {
        try {
          setIsLoading(true);
          setError(null);

          const result = await memoizedFetchOptions(debouncedSearch, paginationStartIndex);

          if (!isCancelled) {
            if ('page' in result) {
              const { items, ...paginationInfo } = result;

              paginationId.current = crypto.randomUUID();

              setOptions(items);
              setPagination(paginationInfo);
            } else {
              paginationId.current = null;

              setPagination(null);
              setOptions(result);
            }
          }
        } catch (error) {
          rum.logError({ error, block: 'shared.ui.Suggest.hooks.useSearchOptions.fetchOptions' });
          setError(error as Error);
        } finally {
          setIsLoading(false);
          isPaginationLoading.current = false;
        }
      })();
    } else {
      setError(null);
      setIsLoading(false);
    }

    return () => {
      isCancelled = true;
    };
  }, [enableEmptySearch, memoizedFetchOptions, debouncedSearch, isActive, paginationStartIndex]);

  const getNextPage = useEvent(async () => {
    if (!pagination || isPaginationLoading.current || pagination.page === pagination.pages) {
      return;
    }

    isPaginationLoading.current = true;

    try {
      const id = paginationId.current;
      const result = (await memoizedFetchOptions(debouncedSearch, pagination.page + 1)) as TPaginatedResponse<T>;

      if (id === paginationId.current) {
        const { items, ...paginationInfo } = result;

        setOptions((current) => [...current, ...items]);
        setPagination(paginationInfo);
      }
    } catch {
      rum.logError({ error, block: 'shared.ui.Suggest.hooks.useSearchOptions.loadPage' });
      setError(error as Error);
    } finally {
      isPaginationLoading.current = false;
    }
  });

  return {
    options,
    isLoading: isLoading || isTyping,
    isEmpty: !isLoading && !isTyping && !error && options.length === 0,
    error,
    pagination,
    getNextPage,
    debouncedSearch,
  };
};
