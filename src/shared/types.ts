export type TAnyObject = Record<string, unknown>;

export type TISODate = string;

export enum ReviewStatus {
  ACTUAL = 'ACTUAL',
  NEED_REVIEW = 'IN_REVIEW',
  NOT_RELEVANT = 'OBSOLETE',
  DRAFT = 'DRAFT',
}

export type TPaginatedResponse<T> = {
  items: T[];
  total: number;
  page: number;
  pages: number;
  size: number;
};

export type TItemType = 'folder' | 'question' | 'answer' | 'all';

export type TSearchLoggerPayload = {
  query: string;
  type: TItemType;
  results: string;
  selectedResult: string | null;
};
