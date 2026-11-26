import { useEffect, useState } from 'react';

import { getStaffUserData } from './staffUserData';
import { type TUserData } from './types';

export const useStaffUserData = (login: string) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [data, setData] = useState<TUserData | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const data = await getStaffUserData(login);

        setData(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [login]);

  return {
    isLoading,
    isError,
    data,
  };
};
