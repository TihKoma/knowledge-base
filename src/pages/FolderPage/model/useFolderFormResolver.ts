import { addRequiredFieldsValidation, useResolver } from '@yandex-infradev/shared/form';

import { MAX_LENGTH_DESCRIPTION, MIN_LENGTH_DESCRIPTION } from 'entities/folder';

import { useTranslation } from '../lib';

import { type TFolderForm } from './types';

export const useFolderFormResolver = () => {
  const { t } = useTranslation();

  return useResolver<TFolderForm>(
    (values, setError) => {
      addRequiredFieldsValidation<TFolderForm>({
        values,
        setError,
        errorMessage: t('requiredField'),
        fields: ['nameRu', 'nameEn'],
      });

      const trimmedDescriptionRu = values.shortDescriptionRu?.trim() || '';

      if (trimmedDescriptionRu.length === 0) {
        setError('shortDescriptionRu', t('requiredField'));
      } else if (trimmedDescriptionRu.length < MIN_LENGTH_DESCRIPTION) {
        setError('shortDescriptionRu', t('lowerLimitDescriptionLengthError', { length: MIN_LENGTH_DESCRIPTION }));
      } else if (trimmedDescriptionRu.length > MAX_LENGTH_DESCRIPTION) {
        setError('shortDescriptionRu', t('upperLimitDescriptionLengthError', { length: MAX_LENGTH_DESCRIPTION }));
      }

      const trimmedDescriptionEn = values.shortDescriptionEn?.trim() || '';

      if (trimmedDescriptionEn.length === 0) {
        setError('shortDescriptionEn', t('requiredField'));
      } else if (trimmedDescriptionEn.length < MIN_LENGTH_DESCRIPTION) {
        setError('shortDescriptionEn', t('lowerLimitDescriptionLengthError', { length: MIN_LENGTH_DESCRIPTION }));
      } else if (trimmedDescriptionEn.length > MAX_LENGTH_DESCRIPTION) {
        setError('shortDescriptionEn', t('upperLimitDescriptionLengthError', { length: MAX_LENGTH_DESCRIPTION }));
      }
    },
    (result) => {
      return {
        nameRu: result.nameRu.trim(),
        nameEn: result.nameEn.trim(),
        shortDescriptionRu: result.shortDescriptionRu.trim(),
        shortDescriptionEn: result.shortDescriptionEn.trim(),
        internalResolution: result.internalResolution.trim(),
        descriptionRu: result.descriptionRu.trim(),
        descriptionEn: result.descriptionEn.trim(),
      };
    },
  );
};
