import { getObjectEntries } from '@yandex-infradev/shared/object';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

import { type TAnswer, type TCreateAnswerPayload, questionModel } from 'entities/question';
import { showParentFolderShortDescriptionModal } from 'features/ParentFolderShortDescription';
import { handleValidationError, isStandardizedValidationError, showErrorToast } from 'shared/lib/errors';
import { toast } from 'shared/lib/toaster';

import { useTranslation } from '../lib';

import {
  type TAnswerTemplateConfig,
  type TAnswerTemplateField,
  getAnswerTemplateConfig,
  shouldUseAnswerTemplateDefault,
} from './answerTemplateConfig';
import { formatAnswerToFormData } from './formatAnswerToFormData';
import { getUpdatePayload } from './getUpdatePayload';
import { type TAnswerFormState } from './types';
import { useAnswerFormResolver } from './useAnswerFormResolver';
import { useAnswerTemplateConfigs } from './useAnswerTemplateConfigs';

const NON_TEMPLATE_FIELDS = new Set<keyof TCreateAnswerPayload>(['answerType', 'answerTemplateId']);

const applyAnswerTemplateDefaultsToPayload = <TPayload extends Partial<TCreateAnswerPayload>>(
  payload: TPayload,
  config: TAnswerTemplateConfig,
): TPayload => {
  const overrides: Partial<TCreateAnswerPayload> = {};

  for (const [key, value] of getObjectEntries(config.payloadDefaultValues)) {
    if (NON_TEMPLATE_FIELDS.has(key) || !shouldUseAnswerTemplateDefault(config, key as TAnswerTemplateField)) {
      continue;
    }

    Object.assign(overrides, { [key]: value });
  }

  return { ...payload, ...overrides };
};

const isHdportalValidationError = (error: unknown): boolean => {
  return (
    isStandardizedValidationError<keyof TAnswerFormState>(error) &&
    error.response.data.errors.some((err) => err.attr === 'integrationWithHdportal')
  );
};

export type TUseAnswerFormArgs = {
  answer?: TAnswer;
  onClose: () => void;
  setIsEditMode: (isEditMode: boolean) => void;
};

export const useAnswerForm = ({ answer, onClose, setIsEditMode }: TUseAnswerFormArgs) => {
  const defaultValues = useMemo(() => formatAnswerToFormData(answer), [answer]);
  const { configs: answerTemplateConfigs } = useAnswerTemplateConfigs();
  const resolver = useAnswerFormResolver();
  const [isDisabled, setIsDisabled] = useState(false);
  const submitSucceededRef = useRef(false);
  const form = useForm<TAnswerFormState>({
    defaultValues,
    resolver,
    reValidateMode: 'onSubmit',
    disabled: isDisabled,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  const { t } = useTranslation();

  const onSubmit = form.handleSubmit(async () => {
    setIsDisabled(true);
    submitSucceededRef.current = false;
    const { id: answerId, ...data } = resolver.getData();
    const isCreateMode = answerId === null;
    const activeConfig = getAnswerTemplateConfig(answerTemplateConfigs, data.answerType);

    try {
      if (isCreateMode) {
        const createPayload: TCreateAnswerPayload = {
          ...applyAnswerTemplateDefaultsToPayload(data, activeConfig),
          answerTemplateId: activeConfig.answerTemplateId,
        };

        await questionModel.createAnswer(createPayload);
      } else {
        const isAnswerTypeDirty = Boolean(form.formState.dirtyFields.answerType);
        const updateBase = applyAnswerTemplateDefaultsToPayload(
          getUpdatePayload({ ...data, id: answerId }, form.formState.dirtyFields, answer),
          activeConfig,
        );
        const updatePayload = isAnswerTypeDirty
          ? { ...updateBase, answerTemplateId: activeConfig.answerTemplateId }
          : updateBase;

        await questionModel.updateAnswer(updatePayload);
      }

      toast.success({
        name: answerId ? 'updateAnswerSuccessToastTitle' : 'createAnswerSuccessToastTitle',
        title: answerId ? t('updateAnswerSuccessToastTitle') : t('createAnswerSuccessToastTitle'),
      });

      submitSucceededRef.current = true;

      if (answerId) {
        setIsEditMode(false);
      } else {
        onClose();
      }
    } catch (error) {
      if (isHdportalValidationError(error)) {
        const questionId = questionModel.getQuestionId();

        if (questionId) {
          const result = await showParentFolderShortDescriptionModal({ questionId });

          if (result === 'success') {
            setIsDisabled(false);

            return onSubmit();
          }
        }
      } else {
        const isValidationError = handleValidationError(error, form.setError);

        if (!isValidationError) {
          showErrorToast({
            title: t(isCreateMode ? 'createAnswerErrorTitle' : 'updateAnswerErrorTitle'),
            description: t(isCreateMode ? 'createAnswerErrorDescription' : 'updateAnswerErrorDescription'),
            error,
          });
        }
      }
    }
    setIsDisabled(false);
  });

  const onReset = () => form.reset();

  return {
    form,
    onSubmit,
    onReset,
    submitSucceededRef,
  };
};
