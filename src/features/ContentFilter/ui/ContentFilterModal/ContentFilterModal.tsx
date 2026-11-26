import { Dialog, DialogBody, DialogFooter, DialogHeader, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useState } from 'react';

import { contentFilterModel, useContentFilterStore } from 'entities/contentFilter';
import { TEST_ID } from 'shared/constants/testId';
import { Suggest, type TStaffUserSuggestValue, suggestDataProviders } from 'shared/ui/Suggest';

import { useTranslation } from '../../lib';

import s from './ContentFilterModal.module.scss';

type TContentFilterModalProps = {
  className?: string;
  open?: boolean;
  onClose: () => void;
};

export const ContentFilterModal: FC<TContentFilterModalProps> = (props) => {
  const { className, open, onClose } = props;
  const { t } = useTranslation();
  const isLoading = useContentFilterStore((s) => s.isLoading);
  const [value, setValue] = useState<TStaffUserSuggestValue[]>(() => {
    const login = useContentFilterStore.getState().user?.login;

    return login ? [{ login, key: login, label: '', fullName: '' }] : [];
  });

  const handleClose = () => {
    if (!isLoading) {
      onClose();
    }
  };

  const handleApply = async () => {
    const login = value[0]?.login;

    if (!login) {
      return;
    }

    await contentFilterModel.getUserInfo(login);
    onClose();
  };

  return (
    <Dialog
      open={Boolean(open)}
      onClose={handleClose}
      className={clsx(s.container, className)}
      hasCloseButton={!isLoading}
      initialFocus={1}
      size={'m'}
    >
      <DialogHeader caption={t('title')} />

      <DialogBody>
        <div className={s.content} data-qa={TEST_ID.contentFilter.modal}>
          <Text variant={'body-1'} className={s.description}>
            {t('description')}
          </Text>

          <Text variant={'subheader-1'} className={s.label}>
            {t('loginLabel')}
          </Text>
          <Suggest<TStaffUserSuggestValue>
            placeholder={t('loginPlaceholder')}
            {...suggestDataProviders.staffUser}
            qa={TEST_ID.contentFilter.searchInput}
            value={value}
            onChange={setValue}
            multiple={false}
          />
        </div>
      </DialogBody>

      <DialogFooter
        textButtonApply={t('apply')}
        propsButtonApply={{
          loading: isLoading,
          disabled: value.length === 0,
          qa: TEST_ID.contentFilter.applyButton,
        }}
        onClickButtonApply={handleApply}
        textButtonCancel={t('reset')}
        propsButtonCancel={{ disabled: isLoading }}
        onClickButtonCancel={() => {
          contentFilterModel.reset();
          handleClose();
        }}
      />
    </Dialog>
  );
};
