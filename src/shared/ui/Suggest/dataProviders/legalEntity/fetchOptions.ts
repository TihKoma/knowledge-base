import { questionApi } from 'entities/question';
import { AudienceType, type TAudience } from 'entities/question/api';
import { fetchAllPages } from 'shared/lib/fetchAllPages';

import type { TFetchOptions } from '../../types';

import { getLegalEntitySuggestValue } from './helpers';
import type { TLegalEntitySuggestValue } from './types';

let promise: Promise<TAudience[]> | null = null;
let options: TLegalEntitySuggestValue[] | null = null;

export const fetchOptions: TFetchOptions<TLegalEntitySuggestValue> = async () => {
  try {
    // запрашиваем все аудитории 1 раз и кешируем
    if (!promise) {
      promise = fetchAllPages(questionApi.getAudiences, {
        size: 1000,
        types: [AudienceType.COUNTRY, AudienceType.LEGAL_ENTITY],
      });
    }

    if (!options) {
      const items = await promise;
      const parentIds = new Set(
        items.filter((item) => item.type === AudienceType.LEGAL_ENTITY).map((item) => item.parentId),
      );

      options = items
        .filter(({ type, id }) => type === AudienceType.LEGAL_ENTITY || parentIds.has(id))
        .map(getLegalEntitySuggestValue);
    }

    return options;
  } catch (error) {
    promise = null;
    options = null;

    throw error;
  }
};
