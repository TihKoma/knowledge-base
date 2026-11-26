import debounce from 'lodash-es/debounce';

import { rum } from '../rum';

import { getUsersInfo } from './requests';
import type { TLogin, TUserData } from './types';

const queue = new Set<TLogin>();
const promises = new Map<
  TLogin,
  { promise: Promise<TUserData>; resolve: (data: TUserData) => void; reject: () => void }
>();

const load = debounce(() => {
  const logins = new Set(queue);

  queue.clear();

  if (logins.size === 0) {
    return;
  }

  (async () => {
    try {
      const users = await getUsersInfo([...logins]);

      users.forEach((user) => {
        const login = user.login;

        logins.delete(login);

        promises.get(login)?.resolve(user);
      });

      logins.forEach((login) => {
        promises.get(login)?.reject();
      });
    } catch (error) {
      rum.logError({ error, block: 'shared.lib.staffUserData.staffUserData' });
    }
  })();
}, 300);

export const getStaffUserData = (login: string) => {
  const promise = promises.get(login);

  if (!promise) {
    queue.add(login);
    let resolve: (value: TUserData) => void;
    let reject: () => void;

    const promise = new Promise<TUserData>((onResolve, onReject) => {
      resolve = onResolve;
      reject = onReject;
    });

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    promises.set(login, { promise, resolve, reject });
    load();
  }

  return promises.get(login)!.promise;
};
