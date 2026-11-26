export { useTreeStore, treeModel, type TTreeKey, type TTreeNode } from './model';
export { type TTreeItem, TreeNodeType, type TTreeItemId, type TTreePathItem } from './api';
import { api } from './api';

export * from './lib/key';

export const treeApi = { getTreeNodes: api.getTreeNodes };
