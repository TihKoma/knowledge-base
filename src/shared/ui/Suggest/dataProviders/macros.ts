import { questionApi } from 'entities/question';

import { type TDataProvider } from '../types';

export const macros: TDataProvider = {
  fetchOptions: async (search, currentValue, page) => {
    const { items, ...pagiantion } = await questionApi.getMacros(search, page);

    return {
      ...pagiantion,
      items: items.map(({ id, name }) => ({ key: id, label: name })),
    };
  },
  enableEmptySearch: true,
};
