import { clsx } from 'clsx';
import { type FC } from 'react';

import { useQuestionStore } from 'entities/question';
import { MediaEntityType } from 'shared/api';
import { FormField } from 'shared/ui/FormField';
import { useYfmUploadConfig } from 'shared/ui/YfmEditor';
import { TranslateButton, useAutoTranslatePlainTextButton, useAutoTranslateYfmEditorButton } from 'shared/ui/form';

import { useTranslation } from '../../lib';
import { type TQuestionForm } from '../../model';
import { FoldersList } from '../FoldersList';

import { TextInput, YfmEditor } from './components';

import s from './Content.module.scss';

type TContentEditModeProps = {
  className?: string;
};

export const ContentEditMode: FC<TContentEditModeProps> = ({ className }) => {
  const { t } = useTranslation();
  const questionId = useQuestionStore((s) => s.data?.id);
  const uploadConfig = useYfmUploadConfig(MediaEntityType.Question, questionId);
  const translateNameProps = useAutoTranslatePlainTextButton<TQuestionForm>({ nameRu: 'nameRu', nameEn: 'nameEn' });
  const { editorRefRu, editorRefEn, buttonProps: translateDescriptionProps } = useAutoTranslateYfmEditorButton();

  return (
    <div className={clsx(s.container, s.containerEdit, className)}>
      <FormField label={`${t('name')} RU`}>
        <TextInput name={'nameRu'} size={'xl'} className={s.nameInput} />
      </FormField>

      <FormField label={`${t('name')} EN`} after={<TranslateButton {...translateNameProps} />}>
        <TextInput name={'nameEn'} size={'xl'} className={s.nameInput} />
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

      <FoldersList />
    </div>
  );
};
