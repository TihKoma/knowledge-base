import { DialogBody, DialogFooter, Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { useTranslation } from '../lib';

import s from './ParentFolderShortDescriptionModal.module.scss';

type TParentFolderShortDescriptionModalErrorProps = {
  onCancel: () => void;
};

export const ParentFolderShortDescriptionModalError: FC<TParentFolderShortDescriptionModalErrorProps> = ({
  onCancel,
}) => {
  const { t } = useTranslation();

  return (
    <>
      <DialogBody className={s.body}>
        <Text variant={'body-1'} color={'danger'}>
          {t('shortDescriptionLoadingError')}
        </Text>
      </DialogBody>
      <DialogFooter
        textButtonApply={t('save')}
        propsButtonApply={{ disabled: true }}
        onClickButtonApply={() => {}}
        textButtonCancel={t('cancel')}
        onClickButtonCancel={onCancel}
      />
    </>
  );
};
