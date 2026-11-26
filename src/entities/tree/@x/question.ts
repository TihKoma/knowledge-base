import { treeModel } from '../model';

export { TreeNodeType, type TTreeItemId, type TTreePathItem } from '../api/types';
export type { TTreeKey } from '../model/types';

export const localUpdateTreeData = treeModel.localUpdateData;
export const loadTreeByPath = treeModel.loadTreeByPath;
export const reloadChildNodes = treeModel.reloadChildNodes;
export const localDeleteTreeData = treeModel.localDeleteData;
