import { type AxiosError } from 'axios';

import { type TContentFilterAudience } from '../api';

export type TContentFilterUser = {
  login: string;
  audiences: TContentFilterAudience[];
};

export type TContentFilterState = {
  user: TContentFilterUser | null;
  isLoading: boolean;
  error: AxiosError | null;
};
