import { type TTreeItem, type TTreeItemId } from '../api';
import { TREE_KEY_SEPARATOR, type TTreeKey } from '../model';

export const getTreeKey = (item: Pick<TTreeItem, 'id' | 'parentId'>): TTreeKey => {
  return `${item.parentId}${TREE_KEY_SEPARATOR}${item.id}`;
};

type TParseTreeKeyResult = { parentId: TTreeItemId | null; id: TTreeItemId };

export const parseTreeKey = (key: TTreeKey): TParseTreeKeyResult => {
  const [parentId, id] = key.split(TREE_KEY_SEPARATOR) as [string, string];

  return {
    parentId: parentId === 'null' ? null : parentId,
    id,
  };
};
