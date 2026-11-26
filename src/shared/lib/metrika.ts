import bowser from 'bowser';

import { APP_VERSION, Y_METRIKA_ID } from 'shared/constants/environment';
import { type TSearchLoggerPayload } from 'shared/types';

let staffLogin: string;

export const setUser = (login: string) => {
  staffLogin = login;
};

export enum ReachGoal {
  OPEN_FOLDER = 'OPEN_FOLDER',
  OPEN_QUESTION = 'OPEN_QUESTION',
  OPEN_ANSWER = 'OPEN_ANSWER',
  COPY_ANSWER = 'COPY_ANSWER',
  COPY_MACROS = 'COPY_MACROS',
  RUN_AI_SEARCH = 'RUN_AI_SEARCH',
  RUN_SIMPLE_SEARCH = 'RUN_SIMPLE_SEARCH',
}

export type TLogReachGoalParams = {
  [ReachGoal.OPEN_FOLDER]: { folder: string };
  [ReachGoal.OPEN_QUESTION]: { question: string; folder?: string };
  [ReachGoal.OPEN_ANSWER]: { answer: string; question?: string; folder?: string };
  [ReachGoal.COPY_ANSWER]: { answer: string; question?: string; folder?: string };
  [ReachGoal.COPY_MACROS]: { macros: string; answer?: string; question?: string; folder?: string };
  [ReachGoal.RUN_AI_SEARCH]: TSearchLoggerPayload;
  [ReachGoal.RUN_SIMPLE_SEARCH]: TSearchLoggerPayload;
};

const clientEnvironment = bowser.parse(window.navigator.userAgent);

/** Логирует цель в Яндекс Метрику, подробнее: https://yandex.ru/support/metrica/objects/reachgoal.html */
const logReachGoal = <T extends ReachGoal>(goal: T, params: TLogReachGoalParams[T]) => {
  const payload = {
    ...params,
    staffLogin,
    clientEnvironment,
    appVersion: APP_VERSION,
    timestamp: Date.now(),
  };

  // eslint-disable-next-line no-console
  console.log('LOG Y METRIKA GOAL', goal, payload);

  if (typeof window.ym === 'function') {
    window.ym(Y_METRIKA_ID, 'reachGoal', goal, payload);
  }
};

export const metrika = {
  logReachGoal,
  setUser,
};
