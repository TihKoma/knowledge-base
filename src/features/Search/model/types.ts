import { type SearchEntityType, type TSearchItemV2 } from '../api';

export type TSearchResultState = {
  items: TSearchItemV2[] | null;
  isLoading: boolean;
  error: unknown | null;
};

export type TSearchState = {
  value: string;
  results: TSearchResultState;
  aiSearch: TSearchResultState;
  entityType: SearchEntityType | null;
};
