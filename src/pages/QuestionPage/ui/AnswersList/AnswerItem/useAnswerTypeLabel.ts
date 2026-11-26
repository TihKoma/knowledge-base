import { useMemo } from 'react';

import { AnswerType, type TAnswer, useQuestionStore } from 'entities/question';

import { useTranslation } from '../../../lib';

export function useAnswerTypeLabel(answer: TAnswer): string {
  const { t } = useTranslation();
  const answerTemplates = useQuestionStore((state) => state.answerTemplates);
  const answerType = answer.answerType ?? AnswerType.QuickAnswer;

  return useMemo(() => {
    const templateName = answer.answerTemplateId
      ? answerTemplates.find((template) => template.id === answer.answerTemplateId)?.name
      : undefined;

    return templateName || t(answerType);
  }, [answer.answerTemplateId, answerTemplates, answerType, t]);
}
