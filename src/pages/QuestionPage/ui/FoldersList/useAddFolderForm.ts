import { useResolver } from '@yandex-infradev/shared/form';
import { useForm } from 'react-hook-form';

import { questionModel } from 'entities/question';
import { handleValidationError, showErrorToast } from 'shared/lib/errors';
import { type TSuggestBaseValue } from 'shared/ui/Suggest';

import { useTranslation } from '../../lib';

export type TAddFolderForm = {
  folderId: TSuggestBaseValue[];
};

const DEFAULT_VALUES: TAddFolderForm = {
  folderId: [],
};

const useFormResolver = () => {
  const { t } = useTranslation();

  return useResolver<TAddFolderForm, TAddFolderForm>(
    (values, setError) => {
      if (!values.folderId || values.folderId.length === 0) {
        setError('folderId', t('requiredField'));
      }
    },
    (result) => result,
  );
};

export type TUseAddFolderFormArgs = {
  onClose: () => void;
};

export const useAddFolderForm = ({ onClose }: TUseAddFolderFormArgs) => {
  const resolver = useFormResolver();
  const { t } = useTranslation();
  const form = useForm({ defaultValues: DEFAULT_VALUES, resolver });

  const onSubmit = form.handleSubmit(async () => {
    try {
      const payload = resolver.getData();
      const folder = payload.folderId[0];

      if (!folder) {
        return;
      }

      await questionModel.addFolder({ id: folder.key, name: folder.label });
      onClose();
    } catch (error) {
      const isValidationError = handleValidationError(error, form.setError);

      if (!isValidationError) {
        showErrorToast({
          title: t('addFolderError'),
          error,
        });
      }
    }
  });

  return {
    form,
    onSubmit,
  };
};
