import queryString from 'query-string';

import { $api } from 'shared/lib/axios';
import { type TFetchOptions } from 'shared/ui/Suggest/@x/SuggestPopup';

import type { TStaffUserSuggestValue } from './types';

type TStaffUserSuggestItem = {
  id: string;
  title: string;
  login: string;
  department_name?: string;
};

type TSearchResponse = {
  people: {
    result: TStaffUserSuggestItem[];
    pagination: {
      page: number;
      per_page: number;
      pages: number;
      count: number;
    };
  };
};

const PER_PAGE = 10;

export const fetchOptions: TFetchOptions<TStaffUserSuggestValue> = async (search, value, page) => {
  const text = search.trim();

  const url = queryString.stringifyUrl({
    url: 'https://search.yandex-team.ru/suggest/',
    query: {
      version: 2,
      layers: 'people',
      'people.per_page': PER_PAGE,
      'people.page': page,
      text: text || undefined,
      favourites: text ? undefined : 1,
      allow_empty: 1,
    },
  });

  const { data } = await $api.get<TSearchResponse>(url);
  // если у пользователя еще нет избранных - isearch не возвращает people
  const { result, pagination } = data.people ?? {
    result: [],
    pagination: { page: 0, per_page: 0, pages: 0, count: 0 },
  };

  const items = result.map((item) => ({
    key: item.id,
    label: `${item.title} @${item.login}`,
    login: item.login,
    fullName: item.title,
    departmentName: item.department_name,
  }));

  return {
    items,
    page: pagination.page,
    pages: items.length > 0 ? pagination.pages - 1 : page,
    total: pagination.count,
    size: pagination.per_page,
  };
};
