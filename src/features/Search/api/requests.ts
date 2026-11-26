import { createGetUrl } from '@yandex-infradev/shared/api';

import { type TTreeItemId } from 'entities/tree';
import { $api } from 'shared/lib/axios';
import { type TPaginatedResponse } from 'shared/types';

import { getMatchedWordIndices } from '../lib/getMatchedWordIndices';

import {
  type TRunAiSearchArgs,
  type TRunAiSearchResponse,
  type TRunSearchArgs,
  type TRunSearchV2Args,
  type TSearchItem,
  type TSearchItemV2,
  type TSearchItemV2Response,
} from './types';

const getSearchUrl = createGetUrl('v1/search');

const getMatchedInByWords = (item: TSearchItemV2): TSearchItemV2['matchedIn'] => {
  const { answer, internalResolution, matchedWords, name } = item;

  return {
    name: getMatchedWordIndices(name, matchedWords?.name),
    answer: getMatchedWordIndices(answer, matchedWords?.answer),
    internalResolution: getMatchedWordIndices(internalResolution, matchedWords?.internalResolution),
  };
};

// Нормализует v1 в v2
const toV2Item = (item: TSearchItem): TSearchItemV2 => ({
  id: item.id,
  type: item.type,
  name: item.name,
  pathItems: item.pathItems,
  answer: null,
  internalResolution: null,
  matchedIn: { name: [], answer: [], internalResolution: [] },
});

export const runSearch = async (args: TRunSearchArgs) => {
  const { search, type, signal } = args;
  const { data } = await $api.get<TPaginatedResponse<TSearchItem>>(
    getSearchUrl('', {
      search,
      type,
      page: 1,
      page_size: 10,
    }),
    { signal },
  );

  const usedIds = new Set<TTreeItemId>();

  return data.items
    .filter((item) => {
      if (usedIds.has(item.id)) {
        return false;
      }

      usedIds.add(item.id);

      return true;
    })
    .map(toV2Item);
};

const getSearchV2Url = createGetUrl('v2/search');

export const runSearchV2 = async (args: TRunSearchV2Args): Promise<TSearchItemV2[]> => {
  const { search, login, limit = 10, type, signal, searchConfig, useMatchedWords = false } = args;
  const { data } = await $api.get<TSearchItemV2Response>(
    getSearchV2Url('', { search, login, limit, type, ...searchConfig }),
    {
      signal,
    },
  );

  const usedIds = new Set<TTreeItemId>([]);

  return data.items
    .filter((item) => {
      if (usedIds.has(item.id)) {
        return false;
      }

      usedIds.add(item.id);

      return true;
    })
    .map((item) => {
      const matchedIn: TSearchItemV2['matchedIn'] = {
        name: item.matchedIn.name?.map((position) => position - 1) ?? [],
        answer: item.matchedIn.answer?.map((position) => position - 1) ?? [],
        internalResolution: item.matchedIn.internalResolution?.map((position) => position - 1) ?? [],
      };

      return {
        ...item,
        internalResolution: item.internalResolution ?? null,
        matchedIn: useMatchedWords ? getMatchedInByWords(item) : matchedIn,
      };
    });
};

const getAiSearchUrl = createGetUrl('v1/ai-search');

export const runAiSearch = async (args: TRunAiSearchArgs) => {
  const { search, limit = 6, signal, login, type, aiSearchConfig } = args;
  const { data } = await $api.get<TRunAiSearchResponse>(
    getAiSearchUrl('', { search, limit, login, type, ...aiSearchConfig }),
    {
      signal,
    },
  );

  const usedIds = new Set<TTreeItemId>([]);

  return data.items
    .filter((item) => {
      if (usedIds.has(item.id)) {
        return false;
      }

      usedIds.add(item.id);

      return true;
    })
    .map(toV2Item);
};
