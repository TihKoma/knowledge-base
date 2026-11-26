import { type TAudience } from 'entities/question/@x/contentFilter';

export type TGetUserInfoArgs = {
  login: string;
  abortSignal?: AbortSignal;
};

export type TContentFilterAudience = TAudience & { depth: number };

export type TGetUserInfoResponse = {
  id: string;
  login: string;
  audiences: TContentFilterAudience[];
};
