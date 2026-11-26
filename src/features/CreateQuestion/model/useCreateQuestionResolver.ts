import { addRequiredFieldsValidation, useResolver } from '@yandex-infradev/shared/form';

import { useTranslation } from '../lib';

import { CreateQuestionMode, type TCreateQuestionForm } from './types';

export const useCreateQuestionResolver = () => {
  const { t } = useTranslation();

  return useResolver<TCreateQuestionForm>((values, setError) => {
    if (values.mode === CreateQuestionMode.ADD_NEW) {
      addRequiredFieldsValidation<TCreateQuestionForm>({
        values,
        fields: ['nameRu'],
        setError,
        errorMessage: t('requiredField'),
      });
    }

    if (values.mode === CreateQuestionMode.ATTACH_EXISTED && !values.questionId?.length) {
      setError('questionId', t('requiredField'));
    }
  });
};
