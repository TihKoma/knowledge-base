import { getTypedSearchParams } from '@yandex-infradev/shared/searchParams';

type TContentFilterSearchParams = {
  login: string;
};

export const contentFilterSearchParams = getTypedSearchParams<TContentFilterSearchParams>();
