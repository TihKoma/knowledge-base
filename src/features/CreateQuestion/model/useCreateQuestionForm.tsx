import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';

import { type TFolderId, folderModel } from 'entities/folder';
import { questionModel } from 'entities/question';
import { Routes, getRoute } from 'shared/constants/routes';
import { handleValidationError, showErrorToast } from 'shared/lib/errors';
import { toast } from 'shared/lib/toaster';

import { useTranslation } from '../lib';

import { CreateQuestionMode, type TCreateQuestionForm } from './types';
import { useCreateQuestionResolver } from './useCreateQuestionResolver';

const DEFAULT_VALUES: TCreateQuestionForm = {
  nameRu: '',
  mode: CreateQuestionMode.ADD_NEW,
  questionId: [],
};

export type TUseCreateQuestionFormArgs = {
  parentId: TFolderId;
  onClose: () => void;
};

export const useCreateQuestionForm = ({ parentId, onClose }: TUseCreateQuestionFormArgs) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const resolver = useCreateQuestionResolver();
  const form = useForm<TCreateQuestionForm>({ defaultValues: DEFAULT_VALUES, resolver });

  const onCreate = async (payload: TCreateQuestionForm) => {
    try {
      const question = await questionModel.createQuestion({ folderParentId: parentId, nameRu: payload.nameRu });

      toast.success({
        name: 'createQuestion',
        title: t('createQuestionSuccessToastTitle', { name: payload.nameRu }),
      });
      onClose();
      navigate(`${getRoute(Routes.QUESTION, { questionId: question.id })}?parent_id=${parentId}`);
    } catch (error) {
      const isValidationError = handleValidationError(error, form.setError);

      if (!isValidationError) {
        showErrorToast({
          title: t('createQuestionErrorTitle'),
          description: t('createQuestionErrorDescription'),
          error,
        });
      }
    }
  };

  const onAddQuestion = async (payload: TCreateQuestionForm) => {
    try {
      const question = payload.questionId[0];

      if (question) {
        await folderModel.addQuestion(question.key);
        toast.success({
          name: 'addQuestion',
          title: t('addQuestionSuccessToastTitle', { name: question.label }),
        });
      }

      onClose();
    } catch (error) {
      const isValidationError = handleValidationError(error, form.setError);

      if (!isValidationError) {
        showErrorToast({
          title: t('addQuestionErrorTitle'),
          description: t('addQuestionErrorDescription'),
          error,
        });
      }
    }
  };

  const onSubmit = form.handleSubmit(async () => {
    const payload = resolver.getData();
    const handler = payload.mode === CreateQuestionMode.ADD_NEW ? onCreate : onAddQuestion;

    await handler(payload);
  });

  return {
    form,
    onSubmit,
  };
};
