import { clsx } from 'clsx';
import { type FC } from 'react';

import { MAX_LENGTH_DESCRIPTION, MIN_LENGTH_DESCRIPTION, useFolderStore } from 'entities/folder';
import { MediaEntityType } from 'shared/api';
import { TEST_ID } from 'shared/constants/testId';
import { FormField } from 'shared/ui/FormField';
import { useYfmUploadConfig } from 'shared/ui/YfmEditor';
import { TranslateButton, useAutoTranslatePlainTextButton, useAutoTranslateYfmEditorButton } from 'shared/ui/form';

import { useTranslation } from '../../lib';
import { type TFolderForm } from '../../model';

import { TextArea, TextInput, YfmEditor } from './components';

import s from './Content.module.scss';

export type TContentEditModeProps = {
  className?: string;
};

export const ContentEditMode: FC<TContentEditModeProps> = ({ className }) => {
  const { t } = useTranslation();
  const folderId = useFolderStore((s) => s.data?.id);
  const uploadConfig = useYfmUploadConfig(MediaEntityType.Folder, folderId);
  const translateNameProps = useAutoTranslatePlainTextButton<TFolderForm>({ nameRu: 'nameRu', nameEn: 'nameEn' });
  const translateShortDescriptionProps = useAutoTranslatePlainTextButton<TFolderForm>({
    nameRu: 'shortDescriptionRu',
    nameEn: 'shortDescriptionEn',
  });
  const { editorRefRu, editorRefEn, buttonProps: translateDescriptionProps } = useAutoTranslateYfmEditorButton();

  return (
    <div className={clsx(s.container, s.containerEdit, className)} data-qa={TEST_ID.folderPage.editMode}>
      <FormField label={`${t('name')} RU`}>
        <TextInput name={'nameRu'} className={s.nameInput} size={'xl'} />
      </FormField>

      <FormField label={`${t('name')} EN`} after={<TranslateButton {...translateNameProps} />}>
        <TextInput name={'nameEn'} className={s.nameInput} size={'xl'} />
      </FormField>

      <FormField label={`${t('shortDescription')} RU`}>
        <TextArea
          name={'shortDescriptionRu'}
          className={s.nameInput}
          size={'xl'}
          maximumLength={MAX_LENGTH_DESCRIPTION}
          noteView={'inside'}
          hint={t('lowerLimitDescriptionLengthError', { length: MIN_LENGTH_DESCRIPTION })}
        />
      </FormField>

      <FormField label={`${t('shortDescription')} EN`} after={<TranslateButton {...translateShortDescriptionProps} />}>
        <TextArea
          name={'shortDescriptionEn'}
          className={s.nameInput}
          size={'xl'}
          maximumLength={MAX_LENGTH_DESCRIPTION}
          noteView={'inside'}
          hint={t('lowerLimitDescriptionLengthError', { length: MIN_LENGTH_DESCRIPTION })}
        />
      </FormField>

      <FormField label={t('internalResolution')}>
        <YfmEditor name={'internalResolution'} uploadConfig={uploadConfig} />
      </FormField>

      <FormField label={`${t('description')} RU`}>
        <YfmEditor name={'descriptionRu'} editorRef={editorRefRu} uploadConfig={uploadConfig} />
      </FormField>

      <FormField label={`${t('description')} EN`} after={<TranslateButton {...translateDescriptionProps} />}>
        <YfmEditor name={'descriptionEn'} editorRef={editorRefEn} uploadConfig={uploadConfig} />
      </FormField>
    </div>
  );
};
