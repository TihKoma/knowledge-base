import { createGetUrl } from '@yandex-infradev/shared/api';

import { TranslateDirection, sharedApi } from 'shared/api';
import { $api } from 'shared/lib/axios';
import { transformToHtml } from 'shared/ui/YfmPreview/useContentTransformer';

import {
  type TAddQuestionPayload,
  type TAddQuestionResponse,
  type TCreateFolderPayload,
  type TCreateFolderResponse,
  type TFolder,
  type TFolderId,
  type TUpdateFolderPayload,
  type TUpdateFolderResponse,
} from './types';

const getUrl = createGetUrl('v1/folders');

export const createFolder = async (body: TCreateFolderPayload): Promise<TCreateFolderResponse> => {
  const { nameRu, shortDescriptionRu, shortDescriptionEn: providedShortDescriptionEn, parentId } = body;
  const [nameEn, shortDescriptionEn] = await Promise.all([
    sharedApi.translate.text({ text: nameRu, direction: TranslateDirection.RU_EN }),
    providedShortDescriptionEn ??
      sharedApi.translate.text({ text: shortDescriptionRu, direction: TranslateDirection.RU_EN }),
  ]);

  const { data } = await $api.post<{ id: TFolderId }>(getUrl(), {
    parentId,
    nameRu,
    nameEn,
    shortDescriptionRu,
    shortDescriptionEn,
  });

  return { id: data.id, parentId };
};

export const updateFolder = async ({ id, ...restPayload }: TUpdateFolderPayload): Promise<TUpdateFolderResponse> => {
  const body = {
    ...restPayload,
    descriptionRuHtml: transformToHtml(restPayload.descriptionRu),
    descriptionEnHtml: transformToHtml(restPayload.descriptionEn),
    internalResolutionHtml: transformToHtml(restPayload.internalResolution),
  };

  const { data } = await $api.patch<TUpdateFolderResponse>(getUrl(id), body);

  return data;
};

export const deleteFolder = async (id: TFolderId) => {
  await $api.delete(getUrl(id), {
    params: {
      mode: 'delete',
    },
  });
};

export const getFolder = async (id: TFolderId, signal?: AbortSignal): Promise<TFolder> => {
  const { data } = await $api.get<TFolder>(`/v1/trees/${id}/`, { signal });

  return data;
};

export const addQuestion = async ({ questionId, folderId }: TAddQuestionPayload): Promise<TAddQuestionResponse> => {
  await $api.post<TAddQuestionResponse>(getUrl(`${folderId}/question/link`), { questionId });

  return { id: questionId, parentId: folderId };
};
