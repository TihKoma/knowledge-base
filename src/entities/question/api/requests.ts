import { createGetUrl } from '@yandex-infradev/shared/api';
import { isAxiosError } from 'axios';
import qs from 'query-string';

import { TranslateDirection, sharedApi } from 'shared/api';
import { $api } from 'shared/lib/axios';
import { ErrorType } from 'shared/lib/errors';
import { type TPaginatedResponse } from 'shared/types';
import { transformToHtml } from 'shared/ui/YfmPreview/useContentTransformer';

import {
  type TAddFolderPayload,
  type TAddFolderResponse,
  type TAnswer,
  type TAudience,
  type TCreateAnswerPayload,
  type TCreateQuestionPayload,
  type TCreateQuestionResponse,
  type TDeleteAnswerArgs,
  type TGetAnswerTemplatesResponse,
  type TGetAudiencesArgs,
  type TGetMacrosResponse,
  type TGetParentFoldersMissingShortDescriptionResponse,
  type TGetQuestionArgs,
  type TQuestion,
  type TQuestionId,
  type TRemoveFolderPayload,
  type TUpdateAnswerPayload,
  type TUpdateQuestionPayload,
} from './types';

const getUrl = createGetUrl('v1/questions');
const getAnswerTemplatesUrl = createGetUrl('v2/answer_templates');

export const createQuestion = async ({ nameRu, folderParentId }: TCreateQuestionPayload) => {
  const nameEn = await sharedApi.translate.text({ text: nameRu, direction: TranslateDirection.RU_EN });
  const { data } = await $api.post<TCreateQuestionResponse>(getUrl(), { nameRu, nameEn, folderParentId });

  return data;
};

export const getQuestion = async ({ id, parentId, abortSignal }: TGetQuestionArgs): Promise<TQuestion> => {
  const res = await $api.get(getUrl(id, { parent_id: parentId }), { signal: abortSignal });

  return res.data;
};

export const updateQuestion = async (payload: TUpdateQuestionPayload): Promise<TQuestion> => {
  const { id, parentId, ...restPayload } = payload;

  const body = {
    ...restPayload,
    descriptionRuHtml: transformToHtml(restPayload.descriptionRu),
    descriptionEnHtml: transformToHtml(restPayload.descriptionEn),
    internalResolutionHtml: transformToHtml(restPayload.internalResolution),
  };

  const { data } = await $api.patch<TQuestion>(getUrl(id, { parent_id: parentId }), body);

  return data;
};

export const deleteQuestion = async (id: TQuestionId) => {
  await $api.delete(
    getUrl(id, {
      mode: 'delete',
    }),
  );
};

export const createAnswer = async (questionId: TQuestionId, payload: TCreateAnswerPayload): Promise<TAnswer> => {
  const body = {
    ...payload,
    responseTemplateRuHtml: transformToHtml(payload.responseTemplateRu),
    responseTemplateEnHtml: transformToHtml(payload.responseTemplateEn),
    internalResolutionHtml: transformToHtml(payload.internalResolution),
  };

  const { data } = await $api.post(getUrl(`${questionId}/answers`), body);

  return data;
};

export const updateAnswer = async (questionId: TQuestionId, payload: TUpdateAnswerPayload): Promise<TAnswer> => {
  const { id, ...restPayload } = payload;

  const body = {
    ...restPayload,
    responseTemplateRuHtml: transformToHtml(restPayload.responseTemplateRu),
    responseTemplateEnHtml: transformToHtml(restPayload.responseTemplateEn),
    internalResolutionHtml: transformToHtml(restPayload.internalResolution),
  };

  const { data } = await $api.patch(getUrl(`${questionId}/answers/${id}`), body);

  return data;
};

export const deleteAnswer = async (args: TDeleteAnswerArgs) => {
  const { questionId, answerId } = args;

  await $api.delete(
    getUrl(`${questionId}/answers/${answerId}`, {
      mode: 'delete',
    }),
  );
};

export const getAnswerTemplates = async (): Promise<TGetAnswerTemplatesResponse> => {
  const { data } = await $api.get<TGetAnswerTemplatesResponse>(getAnswerTemplatesUrl());

  return data;
};

export const getMacros = async (search: string, page = 1) => {
  const { data } = await $api.get<TGetMacrosResponse>(
    qs.stringifyUrl({
      url: '/v1/macros/',
      query: { search, page, size: 20 },
    }),
  );

  return data;
};

export const getAudiences = async (args: TGetAudiencesArgs): Promise<TPaginatedResponse<TAudience>> => {
  const { page = 1, size = 20, types, search, parentId } = args;
  const { data } = await $api.get<TPaginatedResponse<TAudience>>(
    qs.stringifyUrl(
      {
        url: '/v1/audiences/',
        query: { page, size, types, search, parent_id: parentId },
      },
      { arrayFormat: 'comma' },
    ),
  );

  return data;
};

export const addFolder = async ({ questionId, folderId }: TAddFolderPayload): Promise<TAddFolderResponse> => {
  try {
    const { data } = await $api.post<TAddFolderResponse>(`/v1/folders/${folderId}/question/link/`, { questionId });

    return data;
  } catch (error) {
    /*
     * из-за того, что ручка привязана к папке, а не к вопросу - ошибка линтера летит на поле questionId, а не на folderId
     * поэтому мы патчим ошибку, чтобы иметь возможность использовать ее в форме
     */
    if (isAxiosError(error) && error.response?.data?.type === ErrorType.VALIDATION) {
      const errors = error.response.data.errors || [];

      error.response.data.errors = errors.map((err: Record<string, unknown>) => {
        if (err.attr === 'questionId') {
          return { ...err, attr: 'folderId' };
        }

        return err;
      });
    }

    throw error;
  }
};

export const removeFolder = ({ folderId, questionId }: TRemoveFolderPayload) => {
  return $api.delete<void>(`/v1/folders/${folderId}/question/link/`, { data: { questionId } });
};

export const getParentFoldersMissingShortDescription = async (questionId: TQuestionId) => {
  const { data } = await $api.get<TGetParentFoldersMissingShortDescriptionResponse>('/v1/trees/folders/paths/', {
    params: { question_id: questionId, missing_short_description: true },
  });

  return data;
};
