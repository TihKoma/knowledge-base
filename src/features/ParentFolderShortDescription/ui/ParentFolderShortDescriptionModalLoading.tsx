import { DialogBody, DialogFooter, Loader } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { useTranslation } from '../lib';

import s from './ParentFolderShortDescriptionModal.module.scss';

type TParentFolderShortDescriptionModalLoadingProps = {
  onCancel: () => void;
};

export const ParentFolderShortDescriptionModalLoading: FC<TParentFolderShortDescriptionModalLoadingProps> = ({
  onCancel,
}) => {
  const { t } = useTranslation();

  return (
    <>
      <DialogBody className={s.loaderBody}>
        <Loader size={'m'} />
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
