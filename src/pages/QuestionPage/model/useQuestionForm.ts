import { getDirtyValues } from '@yandex-infradev/shared/form';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useShallow } from 'zustand/shallow';

import { questionModel, useQuestionStore } from 'entities/question';
import { handleValidationError, showErrorToast } from 'shared/lib/errors';
import { toast } from 'shared/lib/toaster';

import { useTranslation } from '../lib';

import { QUESTION_FORM_DEFAULT_VALUES } from './constants';
import { type TQuestionForm } from './types';
import { useQuestionFormResolver } from './useQuestionFormResolver';

export const useQuestionForm = () => {
  const { t } = useTranslation();
  const [disabled, setDisabled] = useState(false);
  const submitSucceededRef = useRef(false);
  const resolver = useQuestionFormResolver();
  const form = useForm<TQuestionForm>({ defaultValues: QUESTION_FORM_DEFAULT_VALUES, resolver, disabled });
  const [nameRu, nameEn, descriptionRu, descriptionEn, internalResolution] = useQuestionStore(
    useShallow((state) => [
      state.data?.nameRu ?? '',
      state.data?.nameEn ?? '',
      state.data?.descriptionRu ?? '',
      state.data?.descriptionEn ?? '',
      state.data?.internalResolution ?? '',
    ]),
  );
  const reset = form.reset;

  useEffect(() => {
    reset({ nameRu, nameEn, descriptionRu, descriptionEn, internalResolution } satisfies TQuestionForm);
  }, [nameRu, descriptionRu, internalResolution, reset, nameEn, descriptionEn]);

  const onReset = () => form.reset();
  const onSubmit = form.handleSubmit(async () => {
    setDisabled(true);
    submitSucceededRef.current = false;
    const data = resolver.getData();
    const payload = getDirtyValues(data, form.formState.dirtyFields);

    try {
      await questionModel.updateQuestion(payload);

      toast.success({
        name: 'updateQuestionSuccess',
        title: t('updateQuestionSuccessToastTitle', { name: data.nameRu }),
      });

      submitSucceededRef.current = true;
    } catch (error) {
      const isValidationError = handleValidationError(error, form.setError);

      if (!isValidationError) {
        showErrorToast({
          title: t('updateQuestionErrorTitle'),
          description: t('updateQuestionErrorDescription'),
          error,
        });
      }
    }

    setDisabled(false);
  });

  return { form, onReset, onSubmit, submitSucceededRef };
};
