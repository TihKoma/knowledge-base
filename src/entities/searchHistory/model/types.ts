import { type TTreeItemId, type TTreePathItem } from 'entities/tree/@x/searchHistory';

export enum SearchEntityType {
  FOLDER = 'FOLDER',
  QUESTION = 'QUESTION',
  ANSWER = 'ANSWER',
}

export type TSearchHistoryItem = {
  id: TTreeItemId;
  type: SearchEntityType;
  name: string;
  pathItems: TTreePathItem[];
};

export type TNormalizedHistoryItems = Record<string, TSearchHistoryItem>;

export type TSearchHistoryState = {
  items: TNormalizedHistoryItems;
  order: TTreeItemId[];
};
