import { type AxiosError, isCancel } from 'axios';

import { type TFolderId } from 'entities/folder/@x/question';
import { updateHistoryItem } from 'entities/searchHistory/@x/question';
import {
  type TTreeItemId,
  TreeNodeType,
  loadTreeByPath,
  localDeleteTreeData,
  localUpdateTreeData,
  reloadChildNodes,
} from 'entities/tree/@x/question';
import { SharedSignal, sharedSignals } from 'shared/lib/axios';
import { ReachGoal, metrika } from 'shared/lib/metrika';
import { rum } from 'shared/lib/rum';
import { createStore } from 'shared/lib/zustand';

import {
  AudienceType,
  type TAnswerId,
  type TCreateAnswerPayload,
  type TCreateQuestionPayload,
  type TQuestionFolder,
  type TQuestionId,
  type TUpdateAnswerPayload,
  type TUpdateQuestionPayload,
  api,
} from '../api';

import { type TQuestionState } from './types';

const initialState: TQuestionState = {
  data: null,
  isEditMode: false,
  isLoading: false,
  error: null,
  failedId: null,
  allCountriesAudience: null,
  allSubdivisionsAudience: null,
  answerTemplates: [],
  isAnswerTemplatesLoading: false,
  answerTemplatesError: null,
};

export const useQuestionStore = createStore(initialState, (setState, getState) => {
  const createQuestion = async (payload: TCreateQuestionPayload) => {
    try {
      const question = await api.createQuestion(payload);

      await reloadChildNodes(question.parentId);

      return question;
    } catch (error) {
      rum.logError({ error, block: 'entities.question.model.useQuestionStore.createQuestion' });

      throw error;
    }
  };

  const loadQuestion = async (id: TQuestionId, parentId?: TTreeItemId) => {
    try {
      setState({ data: null, isLoading: true, error: null, failedId: null, isEditMode: false });

      const question = await api.getQuestion({
        id,
        parentId,
        abortSignal: sharedSignals.getAbortSignal(SharedSignal.GET_PAGE_ENTITY),
      });

      metrika.logReachGoal(ReachGoal.OPEN_QUESTION, {
        question: id,
        folder: question.pathItems.findLast(({ type }) => type === TreeNodeType.FOLDER)?.id,
      });

      await loadTreeByPath(question.pathItems);

      setState({ data: question, isLoading: false, error: null });
      updateHistoryItem({ id: question.id, name: question.nameRu, pathItems: question.pathItems });
    } catch (error) {
      if (isCancel(error)) {
        return;
      }

      rum.logError({ error, block: 'entities.question.model.useQuestionStore.loadQuestion' });
      setState({ data: null, isLoading: false, error: error as AxiosError, failedId: id });
    }
  };

  const setEditMode = (isEditMode: boolean) => setState({ isEditMode });

  const updateQuestion = async (payload: Omit<TUpdateQuestionPayload, 'id' | 'parentId'>) => {
    try {
      const data = getState().data;

      if (!data) {
        return;
      }

      const { id, pathItems } = data;
      const parentId = pathItems.findLast(({ type }) => type === TreeNodeType.FOLDER)?.id;

      const result = await api.updateQuestion({ ...payload, id, parentId });

      localUpdateTreeData({
        id,
        nameRu: result.nameRu,
      });

      setState((current) => {
        if (current.data?.id === result.id) {
          current.isEditMode = false;

          const pathItem = current.data.pathItems.at(-1);

          if (current.data.nameRu !== result.nameRu && pathItem) {
            pathItem.name = result.nameRu;
          }

          current.data = { ...current.data, ...result };
        }
      });
    } catch (error) {
      rum.logError({ error, block: 'entities.question.model.useQuestionStore.updateQuestion' });
      throw error;
    }
  };

  const deleteQuestion = async (id: TQuestionId) => {
    try {
      await api.deleteQuestion(id);

      localDeleteTreeData(id);
    } catch (error) {
      rum.logError({ error, block: 'entities.question.model.useQuestionStore.deleteQuestion' });
      throw error;
    }
  };

  const createAnswer = async (payload: TCreateAnswerPayload) => {
    const questionId = getState().data?.id;

    if (!questionId) {
      return;
    }

    try {
      const newAnswer = await api.createAnswer(questionId, payload);

      setState((current) => {
        if (current.data) {
          current.data.answers.push(newAnswer);
        }
      });
    } catch (error) {
      rum.logError({ error, block: 'entities.question.model.useQuestionStore.createAnswer' });
      throw error;
    }
  };

  const updateAnswer = async (payload: TUpdateAnswerPayload) => {
    const questionId = getState().data?.id;

    if (!questionId) {
      return;
    }

    try {
      const updatedAnswer = await api.updateAnswer(questionId, payload);

      setState((current) => {
        if (current.data && current.data.id === questionId) {
          current.data.answers = current.data.answers.map((answer) =>
            answer.id === updatedAnswer.id ? updatedAnswer : answer,
          );
        }
      });
    } catch (error) {
      rum.logError({ error, block: 'entities.question.model.useQuestionStore.updateAnswer' });
      throw error;
    }
  };

  const deleteAnswer = async (answerId: TAnswerId) => {
    try {
      const questionId = getState().data?.id;

      if (!questionId) {
        throw new Error('have not question id');
      }

      await api.deleteAnswer({ questionId, answerId });

      setState((current) => {
        if (current.data) {
          current.data.answers = current.data.answers.filter((answer) => answer.id != answerId);
        }
      });
    } catch (error) {
      rum.logError({ error, block: 'entities.question.model.useQuestionStore.deleteAnswer' });
      throw error;
    }
  };

  const loadAllAudience = async () => {
    try {
      const { items } = await api.getAudiences({
        types: [AudienceType.ALL_COUNTRIES, AudienceType.ALL_SUBDIVISIONS],
      });

      const allCountriesAudience = items.find((item) => item.type === AudienceType.ALL_COUNTRIES) ?? null;
      const allSubdivisionsAudience = items.find((item) => item.type === AudienceType.ALL_SUBDIVISIONS) ?? null;

      setState({ allCountriesAudience, allSubdivisionsAudience });
    } catch (error) {
      rum.logError({ error, block: 'entities.question.model.useQuestionStore.loadAllAudience' });
      throw error;
    }
  };

  const loadAnswerTemplates = async () => {
    try {
      setState({ isAnswerTemplatesLoading: true, answerTemplatesError: null });

      const { items } = await api.getAnswerTemplates();

      setState({ answerTemplates: items, isAnswerTemplatesLoading: false, answerTemplatesError: null });
    } catch (error) {
      rum.logError({ error, block: 'entities.question.model.useQuestionStore.loadAnswerTemplates' });

      setState({ answerTemplates: [], isAnswerTemplatesLoading: false, answerTemplatesError: error as AxiosError });
    }
  };

  const addFolder = async (folder: TQuestionFolder) => {
    const questionId = getState().data?.id;

    if (!questionId) {
      return;
    }

    try {
      await api.addFolder({ folderId: folder.id, questionId });
      await reloadChildNodes(folder.id);
      setState((current) => {
        if (current.data?.id === questionId) {
          current.data.parentFolders.push(folder);
        }
      });
    } catch (error) {
      rum.logError({ error, block: 'entities.question.model.useQuestionStore.addFolder' });
      throw error;
    }
  };

  const removeFolder = async (id: TFolderId) => {
    const question = getState().data;

    if (!question) {
      return;
    }

    const { id: questionId, parentFolders, pathItems } = question;

    const isRemovedFolderInPath = pathItems.some((item) => item.id === id);
    const remainingFolders = parentFolders.filter((folder) => folder.id !== id);

    try {
      await api.removeFolder({ folderId: id, questionId });

      if (isRemovedFolderInPath) {
        const newParentId = remainingFolders.length > 0 ? remainingFolders[0]?.id : undefined;

        const updatedQuestion = await api.getQuestion({
          id: questionId,
          parentId: newParentId,
        });

        setState((current) => {
          if (current.data?.id === questionId) {
            current.data.pathItems = updatedQuestion.pathItems;
            current.data.parentFolders = remainingFolders;
          }
        });

        await loadTreeByPath(updatedQuestion.pathItems);
        updateHistoryItem({ id: questionId, name: updatedQuestion.nameRu, pathItems: updatedQuestion.pathItems });
      } else {
        setState((current) => {
          if (current.data?.id === questionId) {
            current.data.parentFolders = remainingFolders;
          }
        });
      }

      await reloadChildNodes(id);
    } catch (error) {
      rum.logError({ error, block: 'entities.question.model.useQuestionStore.removeFolder' });
      throw error;
    }
  };

  return {
    createQuestion,
    loadQuestion,
    setEditMode,
    updateQuestion,
    deleteQuestion,
    createAnswer,
    updateAnswer,
    deleteAnswer,
    loadAllAudience,
    loadAnswerTemplates,
    addFolder,
    removeFolder,
  };
});

const {
  createQuestion,
  loadQuestion,
  updateQuestion,
  deleteQuestion,
  createAnswer,
  updateAnswer,
  deleteAnswer,
  loadAllAudience,
  loadAnswerTemplates,
  addFolder,
  removeFolder,
} = useQuestionStore.getState();

const getQuestionId = () => useQuestionStore.getState().data?.id ?? null;
const getParentFolderId = () => useQuestionStore.getState().data?.pathItems.at(-1)?.parentId ?? null;

export const questionModel = {
  createQuestion,
  loadQuestion,
  updateQuestion,
  deleteQuestion,
  createAnswer,
  updateAnswer,
  deleteAnswer,
  loadAllAudience,
  loadAnswerTemplates,
  addFolder,
  removeFolder,
  getQuestionId,
  getParentFolderId,
};
