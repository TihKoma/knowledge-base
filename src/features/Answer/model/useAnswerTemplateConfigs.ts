import { useMemo } from 'react';

import { useQuestionStore } from 'entities/question';
import { FeatureFlag, useFeatureFlag } from 'entities/user';

import { type TAnswerTemplateConfig, getAnswerTemplateConfigs } from './answerTemplateConfig';

export type TUseAnswerTemplateConfigsResult = {
  configs: TAnswerTemplateConfig[];
  isEnabled: boolean;
};

export const useAnswerTemplateConfigs = (): TUseAnswerTemplateConfigsResult => {
  const answerTemplates = useQuestionStore((state) => state.answerTemplates);
  const isEnabled = useFeatureFlag(FeatureFlag.USE_ANSWER_TEMPLATES);
  const configs = useMemo(() => getAnswerTemplateConfigs(answerTemplates, isEnabled), [answerTemplates, isEnabled]);

  return { configs, isEnabled };
};
