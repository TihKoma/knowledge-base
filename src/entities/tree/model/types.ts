import { type TTreeItemId, type TreeNodeType } from '../api';

export const TREE_KEY_SEPARATOR = '|TREE_KEY_SEPARATOR|';

export type TTreeKey = `${TTreeItemId | null}${typeof TREE_KEY_SEPARATOR}${TTreeItemId}`;

export type TUINormalizedItem = {
  key: TTreeKey;
  dataId: TTreeItemId;
  isLoading: boolean;
  children: TTreeKey[] | null;
};

export type TTreeNode = {
  id: TTreeItemId;
  type: TreeNodeType;
  nameRu: string;
  nameEn: string | null;
  isEmpty: boolean;
  parentIds: (TTreeItemId | null)[];
};

export type TTreeState = {
  root: TTreeKey[];
  ui: Record<TTreeKey, TUINormalizedItem>;
  data: Record<TTreeItemId, TTreeNode>;
  loadedKeys: Set<TTreeKey>;
  expandedKeys: Set<TTreeKey>;
  selectedKey: TTreeKey | null;
};
