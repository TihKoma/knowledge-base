import { Dialog, DialogBody, DialogFooter, DialogHeader, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';
import { FormProvider } from 'react-hook-form';

import { type TFolderId } from 'entities/folder';
import { TEST_ID } from 'shared/constants/testId';
import { suggestDataProviders } from 'shared/ui/Suggest';

import { useTranslation } from '../../lib';
import { CreateQuestionMode, useCreateQuestionForm } from '../../model';

import { SegmentedRadioGroup, Suggest, TextInput } from './components';

import s from './CreateQuestionModal.module.scss';

export type TCreateQuestionModalProps = {
  className?: string;
  open?: boolean;
  onClose: () => void;
  parentId: TFolderId;
};

export const CreateQuestionModal: FC<TCreateQuestionModalProps> = (props) => {
  const { className, open, onClose, parentId } = props;
  const { t } = useTranslation();
  const { form, onSubmit } = useCreateQuestionForm({ parentId, onClose });
  const isLoading = form.formState.isSubmitting || form.formState.isLoading;
  const mode = form.watch('mode');

  const handleClose = () => {
    if (!isLoading) {
      onClose();
    }
  };

  return (
    <Dialog
      open={Boolean(open)}
      onClose={handleClose}
      className={clsx(s.container, className)}
      hasCloseButton={!isLoading}
      initialFocus={1}
      qa={TEST_ID.createQuestionModal}
    >
      <FormProvider {...form}>
        <DialogHeader caption={t('title')} />

        <DialogBody className={s.body}>
          <Text variant={'body-1'} className={s.description}>
            {t('description')}
          </Text>

          <SegmentedRadioGroup
            name={'mode'}
            className={s.radioButtons}
            size={'l'}
            width={'max'}
            options={[
              { title: t('newQuestion'), value: CreateQuestionMode.ADD_NEW, content: t('newQuestion') },
              {
                title: t('existingQuestion'),
                value: CreateQuestionMode.ATTACH_EXISTED,
                content: t('existingQuestion'),
              },
            ]}
          />

          {mode === CreateQuestionMode.ADD_NEW ? (
            <TextInput name={'nameRu'} placeholder={t('namePlaceholder')} size={'l'} />
          ) : (
            <Suggest
              name={'questionId'}
              placeholder={t('addQuestionPlaceholder')}
              {...suggestDataProviders.questions}
            />
          )}
        </DialogBody>

        <DialogFooter
          textButtonApply={t('submit')}
          propsButtonApply={{ loading: isLoading }}
          onClickButtonApply={() => onSubmit()}
          textButtonCancel={t('cancel')}
          propsButtonCancel={{ disabled: isLoading }}
          onClickButtonCancel={handleClose}
        />
      </FormProvider>
    </Dialog>
  );
};
