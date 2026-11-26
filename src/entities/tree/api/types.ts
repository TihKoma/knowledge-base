import { type TFolderId } from 'entities/folder/@x/tree';
import { type TQuestionId } from 'entities/question/@x/tree';

export type TTreeItemId = TFolderId | TQuestionId;

export enum TreeNodeType {
  FOLDER = 'FOLDER',
  QUESTION = 'QUESTION',
}

export type TTreeItem = {
  id: TTreeItemId;
  type: TreeNodeType;
  nameRu: string;
  nameEn: string | null;
  isEmpty: boolean;
  parentId: TTreeItemId | null;
};

export type TGetTreeNodesArgs = {
  parentId?: TTreeItemId | null;
  type?: TreeNodeType;
  name?: string;
  page?: number;
  pageSize?: number;
  allRecords?: boolean;
  signal?: AbortSignal;
};

export type TGetTreeNodesResponse = {
  items: TTreeItem[];
};

export type TTreePathItem = {
  id: TTreeItemId;
  type: TreeNodeType;
  name: string;
  parentId: TTreeItemId | null;
};
