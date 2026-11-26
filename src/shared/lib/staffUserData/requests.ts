import queryString from 'query-string';

import { $api } from '../axios';

import { type TGetUserInfoResponse, type TLogin, type TUserData } from './types';

export const getUsersInfo = (users: TLogin[]): Promise<TUserData[]> => {
  const url = queryString.stringifyUrl(
    {
      url: '//staff-api.yandex-team.ru/v3/person',
      query: {
        login: users,
        _fields: ['login', 'name'],
      },
    },
    { arrayFormat: 'comma' },
  );

  return $api.get<TGetUserInfoResponse>(url).then(({ data }) =>
    data.result.map((user) => {
      const fullNameRu = `${user?.name?.first?.ru ?? ''} ${user?.name?.last?.ru ?? ''}`.trim();
      const fullNameEn = `${user?.name?.first?.en ?? ''} ${user?.name?.last?.en ?? ''}`.trim();

      return {
        login: user.login,
        fullNameRu: fullNameRu || fullNameEn,
        fullNameEn: fullNameEn || fullNameRu,
      };
    }),
  );
};
