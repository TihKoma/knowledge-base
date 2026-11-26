import { getDirtyValues } from '@yandex-infradev/shared/form';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

import { folderModel, useFolderStore } from 'entities/folder';
import { handleValidationError, showErrorToast } from 'shared/lib/errors';
import { toast } from 'shared/lib/toaster';

import { useTranslation } from '../lib';

import { FOLDER_FORM_DEFAULT_VALUES } from './constants';
import { type TFolderForm } from './types';
import { useFolderFormResolver } from './useFolderFormResolver';

export const useFolderForm = () => {
  const { t } = useTranslation();
  const [disabled, setDisabled] = useState(false);
  const submitSucceededRef = useRef(false);
  const resolver = useFolderFormResolver();
  const form = useForm<TFolderForm>({ defaultValues: FOLDER_FORM_DEFAULT_VALUES, resolver, disabled });
  const data = useFolderStore((state) => state.data);
  const reset = form.reset;

  useEffect(() => {
    reset(
      data
        ? ({
            nameRu: data.nameRu,
            nameEn: data.nameEn ?? '',
            shortDescriptionRu: data.shortDescriptionRu ?? '',
            shortDescriptionEn: data.shortDescriptionEn ?? '',
            descriptionRu: data.descriptionRu ?? '',
            descriptionEn: data.descriptionEn ?? '',
            internalResolution: data.internalResolution ?? '',
          } satisfies TFolderForm)
        : FOLDER_FORM_DEFAULT_VALUES,
    );
  }, [data, reset]);

  const onReset = () => form.reset();
  const onSubmit = form.handleSubmit(async () => {
    setDisabled(true);
    submitSucceededRef.current = false;
    const data = resolver.getData();
    const payload = getDirtyValues(data, form.formState.dirtyFields);

    try {
      await folderModel.updateFolder(payload);
      toast.success({
        name: 'updateFolderSuccess',
        title: t('updateFolderSuccessToastTitle', { name: data.nameRu }),
      });
      submitSucceededRef.current = true;
    } catch (error) {
      const isValidationError = handleValidationError(error, form.setError);

      if (!isValidationError) {
        showErrorToast({ title: t('updateFolderErrorTitle'), description: t('updateFolderErrorDescription'), error });
      }
    }
    setDisabled(false);
  });

  return { form, onReset, onSubmit, submitSucceededRef };
};
