import { type AxiosError, isCancel } from 'axios';

import { type TQuestionId } from 'entities/question/@x/folder';
import { updateHistoryItem } from 'entities/searchHistory/@x/folder';
import {
  TreeNodeType,
  initTree,
  loadTreeByPath,
  localDeleteTreeData,
  localUpdateTreeData,
  reloadChildNodes,
} from 'entities/tree/@x/folder';
import { SharedSignal, sharedSignals } from 'shared/lib/axios';
import { ReachGoal, metrika } from 'shared/lib/metrika';
import { rum } from 'shared/lib/rum';
import { createStore } from 'shared/lib/zustand';

import { type TCreateFolderPayload, type TFolderId, type TUpdateFolderPayload, api } from '../api';

import { type TFolderState } from './types';

const initialState: TFolderState = {
  data: null,
  isLoading: false,
  error: null,
  failedId: null,
  isEditMode: false,
};

export const useFolderStore = createStore(initialState, (setState, getState) => {
  const loadFolder = async (id: TFolderId) => {
    metrika.logReachGoal(ReachGoal.OPEN_FOLDER, { folder: id });

    try {
      setState({ isLoading: true, error: null, data: null, failedId: null, isEditMode: false });

      const data = await api.getFolder(id, sharedSignals.getAbortSignal(SharedSignal.GET_PAGE_ENTITY));

      await loadTreeByPath(data.pathItems);

      setState({ isLoading: false, data });
      updateHistoryItem({ id: data.id, name: data.nameRu, pathItems: data.pathItems });
    } catch (error) {
      if (isCancel(error)) {
        return;
      }

      rum.logError({ error, block: 'entities.folder.model.useFolderStore.loadFolder' });

      setState({ isLoading: false, error: error as AxiosError, failedId: id });
    }
  };

  const setEditMode = (isEditMode: boolean) => setState({ isEditMode });

  const updateFolder = async (payload: Omit<TUpdateFolderPayload, 'id' | 'parentId'>) => {
    try {
      const folder = getState().data;

      if (!folder) {
        throw new Error('folder is not defined');
      }

      const result = await api.updateFolder({ id: folder.id, ...payload });

      setState((current) => {
        current.isEditMode = false;

        if (result.id === current.data?.id) {
          const pathItem = current.data.pathItems.at(-1);

          if (current.data.nameRu !== result.nameRu && pathItem) {
            pathItem.name = result.nameRu;
          }

          current.data = { ...current.data, ...result };
        }
      });

      localUpdateTreeData({
        id: result.id,
        nameRu: result.nameRu,
      });

      return {
        success: true,
        error: null,
      };
    } catch (error) {
      rum.logError({ error, block: 'entities.folder.model.useFolderStore.updateFolder' });
      throw error;
    }
  };

  const createFolder = async (body: TCreateFolderPayload) => {
    try {
      const result = await api.createFolder(body);

      await (result.parentId ? reloadChildNodes(result.parentId) : initTree());

      return result;
    } catch (error) {
      rum.logError({ error, block: 'entities.folder.model.useFolderStore.createFolder' });

      throw error;
    }
  };

  const deleteFolder = async (folderId: TFolderId) => {
    try {
      await api.deleteFolder(folderId);

      localDeleteTreeData(folderId);
    } catch (error) {
      rum.logError({ error, block: 'entities.folder.model.useFolderStore.deleteFolder' });

      throw error;
    }
  };

  const addQuestion = async (questionId: TQuestionId) => {
    const folder = getState().data;

    if (!folder) {
      return;
    }

    try {
      await api.addQuestion({ folderId: folder.id, questionId });
      await loadTreeByPath([{ id: folder.id, type: TreeNodeType.FOLDER, parentId: folder.parentId }], true);
    } catch (error) {
      rum.logError({ error, block: 'entities.folder.model.useFolderStore.addQuestion' });
      throw error;
    }
  };

  return {
    loadFolder,
    setEditMode,
    updateFolder,
    createFolder,
    deleteFolder,
    addQuestion,
  };
});

const { loadFolder, updateFolder, createFolder, deleteFolder, addQuestion } = useFolderStore.getState();

export const folderModel = { loadFolder, updateFolder, createFolder, deleteFolder, addQuestion };
