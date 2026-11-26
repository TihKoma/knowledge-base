import { AudienceType, type TAudience, questionApi } from 'entities/question';

import { type TDataProvider, type TFetchOptions, type TSuggestBaseValue } from '../types';

const fetchOptions: TFetchOptions = async (search, values, page) => {
  const result = await questionApi.getAudiences({ search, page, types: [AudienceType.SUBDIVISIONS] });

  return {
    ...result,
    items: result.items.map(getSubdivisionSuggestValue),
  };
};

export const getSubdivisionSuggestValue = ({ id, name }: TAudience): TSuggestBaseValue => ({ key: id, label: name });

export const subdivisions: TDataProvider = { fetchOptions, enableEmptySearch: true };
