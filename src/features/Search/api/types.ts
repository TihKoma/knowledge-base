import { type SearchEntityType } from 'entities/searchHistory';
import { type TTreeItemId, type TTreePathItem } from 'entities/tree';
import { type TAiSearchConfig, type TSearchConfig } from 'entities/user';

export { SearchEntityType } from 'entities/searchHistory';

export type TSearchItemV2 = {
  id: TTreeItemId;
  type: SearchEntityType;
  name: string;
  answer: string | null;
  internalResolution: string | null;
  pathItems: TTreePathItem[];
  matchedIn: {
    name: number[];
    answer: number[];
    internalResolution: number[];
  };
  matchedWords?: {
    name?: string[];
    answer?: string[];
    internalResolution?: string[];
  };
};

export type TSearchItemV2Response = {
  items: TSearchItemV2[];
};

export type TRunSearchV2Args = {
  search: string;
  login?: string;
  limit?: number;
  type?: SearchEntityType | null;
  signal?: AbortSignal;
  searchConfig?: TSearchConfig;
  useMatchedWords?: boolean;
};

export type TSearchItem = {
  id: TTreeItemId;
  name: string;
  type: SearchEntityType;
  pathItems: TTreePathItem[];
};

export type TRunSearchArgs = {
  type?: SearchEntityType | null;
  search: string;
  signal?: AbortSignal;
};

export type TRunAiSearchArgs = {
  search: string;
  login?: string;
  limit?: number;
  type?: SearchEntityType | null;
  signal?: AbortSignal;
  aiSearchConfig?: TAiSearchConfig;
};

export type TRunAiSearchResponse = {
  items: TSearchItem[];
};
