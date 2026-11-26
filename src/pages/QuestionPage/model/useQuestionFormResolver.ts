import { addRequiredFieldsValidation, useResolver } from '@yandex-infradev/shared/form';

import { useTranslation } from '../lib';

import { type TQuestionForm } from './types';

export const useQuestionFormResolver = () => {
  const { t } = useTranslation();

  return useResolver<TQuestionForm>((values, setError) => {
    addRequiredFieldsValidation<TQuestionForm>({
      values,
      setError,
      errorMessage: t('requiredField'),
      fields: ['nameRu', 'nameEn'],
    });
  });
};
