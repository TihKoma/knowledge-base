import { addRequiredFieldsValidation, useResolver } from '@yandex-infradev/shared/form';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';

import { type TFolderId, folderModel } from 'entities/folder';
import { MAX_LENGTH_DESCRIPTION, MIN_LENGTH_DESCRIPTION } from 'entities/folder';
import { TranslateDirection, sharedApi } from 'shared/api';
import { Routes, getRoute } from 'shared/constants/routes';
import { handleValidationError, isStandardizedValidationError, showErrorToast } from 'shared/lib/errors';
import { toast } from 'shared/lib/toaster';

import { type TCreateFolderTranslate, useTranslation } from '../lib';

import { type TCreateFolderForm } from './types';

const DEFAULT_VALUES: TCreateFolderForm = {
  nameRu: '',
  shortDescriptionRu: '',
  shortDescriptionEn: '',
};

const getDescriptionValidationError = (description: string, t: TCreateFolderTranslate): string | null => {
  if (description.length === 0) {
    return t('requiredField');
  }

  if (description.length < MIN_LENGTH_DESCRIPTION) {
    return t('lowerLimitDescriptionLengthError', { length: MIN_LENGTH_DESCRIPTION });
  }

  if (description.length > MAX_LENGTH_DESCRIPTION) {
    return t('upperLimitDescriptionLengthError', { length: MAX_LENGTH_DESCRIPTION });
  }

  return null;
};

const useFormResolver = (shouldValidateShortDescriptionEn: boolean) => {
  const { t } = useTranslation();

  return useResolver<TCreateFolderForm, TCreateFolderForm>(
    (values, setError) => {
      addRequiredFieldsValidation<TCreateFolderForm>({
        values,
        setError,
        errorMessage: t('requiredField'),
        fields: ['nameRu', 'shortDescriptionRu'],
      });

      const trimmedDescription = values.shortDescriptionRu?.trim() || '';
      const descriptionError = getDescriptionValidationError(trimmedDescription, t);

      if (descriptionError) {
        setError('shortDescriptionRu', descriptionError);
      }

      if (shouldValidateShortDescriptionEn) {
        const trimmedDescriptionEn = values.shortDescriptionEn?.trim() || '';
        const descriptionEnError = getDescriptionValidationError(trimmedDescriptionEn, t);

        if (descriptionEnError) {
          setError('shortDescriptionEn', descriptionEnError);
        }
      }
    },
    (result) => {
      return {
        nameRu: result.nameRu.trim(),
        shortDescriptionRu: result.shortDescriptionRu.trim(),
        shortDescriptionEn: result.shortDescriptionEn.trim(),
      };
    },
  );
};

export type TUseCreateFolderFormArgs = {
  parentId: TFolderId | null;
  onClose: () => void;
};

export const useCreateFolderForm = ({ parentId, onClose }: TUseCreateFolderFormArgs) => {
  const [isShortDescriptionEnVisible, setIsShortDescriptionEnVisible] = useState(false);
  const resolver = useFormResolver(isShortDescriptionEnVisible);
  const { t } = useTranslation();
  const form = useForm({ defaultValues: DEFAULT_VALUES, resolver });

  const navigate = useNavigate();

  const onSubmit = form.handleSubmit(async () => {
    try {
      const payload = resolver.getData();
      const shortDescriptionEn = (
        isShortDescriptionEnVisible
          ? payload.shortDescriptionEn
          : await sharedApi.translate.text({ text: payload.shortDescriptionRu, direction: TranslateDirection.RU_EN })
      ).trim();
      const shortDescriptionEnError = getDescriptionValidationError(shortDescriptionEn, t);

      form.setValue('shortDescriptionEn', shortDescriptionEn, { shouldDirty: true, shouldTouch: true });
      form.clearErrors('shortDescriptionEn');

      if (shortDescriptionEnError) {
        setIsShortDescriptionEnVisible(true);
        form.setError('shortDescriptionEn', { message: shortDescriptionEnError });

        return;
      }

      const result = await folderModel.createFolder({
        parentId,
        nameRu: payload.nameRu,
        shortDescriptionRu: payload.shortDescriptionRu,
        shortDescriptionEn,
      });

      toast.success({
        name: 'createFolder',
        title: t('createFolderSuccessToastTitle', { name: payload.nameRu }),
      });
      onClose();
      navigate(getRoute(Routes.FOLDER, { folderId: result.id }));
    } catch (error) {
      if (
        isStandardizedValidationError(error) &&
        error.response.data.errors.some(({ attr }) => attr === 'shortDescriptionEn')
      ) {
        setIsShortDescriptionEnVisible(true);
      }

      const isValidationError = handleValidationError(error, form.setError);

      if (!isValidationError) {
        showErrorToast({
          title: t('createFolderErrorTitle'),
          description: t('createFolderErrorDescription'),
          error,
        });
      }
    }
  });

  return {
    form,
    isShortDescriptionEnVisible,
    onSubmit,
  };
};
