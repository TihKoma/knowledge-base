import { type TQuestionId } from 'entities/question/@x/folder';
import { type TTreePathItem, type TreeNodeType } from 'entities/tree/@x/folder';
import { type TISODate } from 'shared/types';

export type TFolderId = string;

export type TFolder = {
  id: TFolderId;
  nameRu: string;
  nameEn: string | null;
  internalResolution: string | null;
  shortDescriptionRu: string | null;
  shortDescriptionEn: string | null;
  descriptionRu: string | null;
  descriptionEn: string | null;
  parentId: TFolderId | null;
  type: TreeNodeType.FOLDER;
  pathItems: TTreePathItem[];
  createdAt?: TISODate;
  updatedAt?: TISODate;
};

export type TCreateFolderPayload = {
  nameRu: string;
  shortDescriptionRu: string;
  shortDescriptionEn?: string;
  parentId: TFolderId | null;
};

export type TCreateFolderResponse = {
  id: TFolderId;
  parentId: TFolderId | null;
};

export type TUpdateFolderPayload = {
  id: TFolderId;
  nameRu?: string;
  nameEn?: string;
  shortDescriptionRu?: string;
  shortDescriptionEn?: string;
  descriptionRu?: string;
  descriptionEn?: string;
  internalResolution?: string;
};

export type TUpdateFolderResponse = {
  id: TFolderId;
  nameRu: string;
  nameEn: string | null;
  shortDescriptionRu: string | null;
  shortDescriptionEn: string | null;
  internalResolution: string | null;
  descriptionRu: string | null;
  descriptionEn: string | null;
  parentId: TFolderId | null;
  createdAt?: TISODate;
  updatedAt?: TISODate;
};

export type TFolderPathItem = {
  id: string;
  name: string;
  parentId: string | null;
  type: string;
};

export type TFolderWithPath = {
  id: TFolderId;
  name: string;
  pathItems: TFolderPathItem[];
};

export type TAddQuestionPayload = {
  questionId: TQuestionId;
  folderId: TFolderId;
};

export type TAddQuestionResponse = {
  id: TQuestionId;
  parentId: TFolderId;
};
