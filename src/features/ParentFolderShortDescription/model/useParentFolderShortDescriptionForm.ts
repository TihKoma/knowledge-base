import { useResolver } from '@yandex-infradev/shared/form';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { type Paths } from 'type-fest';

import {
  MAX_LENGTH_DESCRIPTION,
  MIN_LENGTH_DESCRIPTION,
  type TFolderId,
  type TFolderWithPath,
  folderApi,
} from 'entities/folder';
import { TranslateDirection, sharedApi } from 'shared/api';
import { showErrorToast } from 'shared/lib/errors';
import { rum } from 'shared/lib/rum';

import { useTranslation } from '../lib';

import { type TParentFolderShortDescriptionForm } from './types';

const useFormResolver = (folders: TFolderWithPath[]) => {
  const { t } = useTranslation();

  return useResolver<TParentFolderShortDescriptionForm, TParentFolderShortDescriptionForm>(
    (values, setError) => {
      for (const { id } of folders) {
        const value = values.descriptions?.[id];
        const trimmed = value?.trim() || '';
        const fieldPath = `descriptions.${id}` as Paths<TParentFolderShortDescriptionForm>;

        if (!trimmed) {
          setError(fieldPath, t('requiredField'));
          continue;
        }

        if (trimmed.length < MIN_LENGTH_DESCRIPTION) {
          setError(fieldPath, t('shortDescriptionLowerLimitError', { length: MIN_LENGTH_DESCRIPTION }));
        }

        if (trimmed.length > MAX_LENGTH_DESCRIPTION) {
          setError(fieldPath, t('shortDescriptionUpperLimitError', { length: MAX_LENGTH_DESCRIPTION }));
        }
      }
    },
    (result) => ({
      descriptions: Object.fromEntries(
        Object.entries(result.descriptions).map(([key, value]) => [key, value.trim()]),
      ) as Record<TFolderId, string>,
    }),
  );
};

export type TUseParentFolderShortDescriptionFormArgs = {
  folders: TFolderWithPath[];
  onSuccess: () => void;
};

export const useParentFolderShortDescriptionForm = ({
  folders,
  onSuccess,
}: TUseParentFolderShortDescriptionFormArgs) => {
  const resolver = useFormResolver(folders);
  const { t } = useTranslation();

  const defaultValues: TParentFolderShortDescriptionForm = useMemo(
    () => ({
      descriptions: Object.fromEntries(folders.map(({ id }) => [id, ''])) as Record<TFolderId, string>,
    }),
    [folders],
  );

  const form = useForm({ defaultValues, resolver });

  const onSubmit = form.handleSubmit(async () => {
    try {
      const { descriptions } = resolver.getData();

      await Promise.all(
        folders.map(async ({ id }) => {
          const shortDescriptionRu = descriptions[id] ?? '';
          const shortDescriptionEn = await sharedApi.translate.text({
            text: shortDescriptionRu,
            direction: TranslateDirection.RU_EN,
          });

          await folderApi.updateFolder({ id, shortDescriptionRu, shortDescriptionEn });
        }),
      );

      onSuccess();
    } catch (error) {
      rum.logError({
        error,
        block: 'features.ParentFolderShortDescription.model.useParentFolderShortDescriptionForm.onSubmit',
      });
      showErrorToast({
        title: t('shortDescriptionSubmitErrorTitle'),
        description: t('shortDescriptionSubmitErrorDescription'),
        error,
      });
    }
  });

  return { form, onSubmit };
};
