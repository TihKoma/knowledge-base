import { type FC, type ReactNode, createContext, useContext, useMemo } from 'react';
import { useWatch } from 'react-hook-form';

import { AnswerType } from 'entities/question';

import { type TAnswerTemplateConfig, getAnswerTemplateConfig } from './answerTemplateConfig';
import { type TAnswerFormState } from './types';
import { useAnswerTemplateConfigs } from './useAnswerTemplateConfigs';

export type TAnswerTemplateContextValue = {
  configs: TAnswerTemplateConfig[];
  isEnabled: boolean;
  activeConfig: TAnswerTemplateConfig;
};

const AnswerTemplateContext = createContext<TAnswerTemplateContextValue | null>(null);

export type TAnswerTemplateConfigProviderProps = {
  children: ReactNode;
};

export const AnswerTemplateConfigProvider: FC<TAnswerTemplateConfigProviderProps> = ({ children }) => {
  const { configs, isEnabled } = useAnswerTemplateConfigs();
  const answerType = useWatch<TAnswerFormState, 'answerType'>({ name: 'answerType' }) ?? AnswerType.QuickAnswer;
  const value = useMemo<TAnswerTemplateContextValue>(
    () => ({ configs, isEnabled, activeConfig: getAnswerTemplateConfig(configs, answerType) }),
    [configs, isEnabled, answerType],
  );

  return <AnswerTemplateContext.Provider value={value}>{children}</AnswerTemplateContext.Provider>;
};

export const useAnswerTemplateContext = (): TAnswerTemplateContextValue => {
  const value = useContext(AnswerTemplateContext);

  if (!value) {
    throw new Error('useAnswerTemplateContext must be used inside <AnswerTemplateConfigProvider>');
  }

  return value;
};
