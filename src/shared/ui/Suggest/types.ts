import type { FC } from 'react';

import { type TPaginatedResponse } from 'shared/types';

import { type TRenderMenuProps, type TRenderValuesProps } from './components';

export type TSuggestBaseValue = {
  key: string;
  label: string;
  disabled?: boolean;
};

export type TFetchOptions<T extends TSuggestBaseValue = TSuggestBaseValue> = (
  search: string,
  currentValue: T[],
  page: number,
) => Promise<T[] | TPaginatedResponse<T>>;

export type TDataProvider<T extends TSuggestBaseValue = TSuggestBaseValue> = {
  fetchOptions: TFetchOptions<T>;
  RenderValues?: FC<TRenderValuesProps<T>>;
  RenderMenu?: FC<TRenderMenuProps<T>>;
  enableEmptySearch?: boolean;
  searchDebounce?: number;
  paginationStartIndex?: number;
};

export { type TRenderMenuProps, type TRenderValuesProps } from './components';

export type TPaginationInfo = Omit<TPaginatedResponse<unknown>, 'items'>;
