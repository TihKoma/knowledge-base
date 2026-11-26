export { TreeNodeType, type TTreeItemId, type TTreePathItem } from '../api/types';
export type { TTreeKey } from '../model/types';
import { treeModel } from '../model';

export const localUpdateTreeData = treeModel.localUpdateData;
export const loadTreeByPath = treeModel.loadTreeByPath;
export const reloadChildNodes = treeModel.reloadChildNodes;
export const initTree = treeModel.init;
export const localDeleteTreeData = treeModel.localDeleteData;
