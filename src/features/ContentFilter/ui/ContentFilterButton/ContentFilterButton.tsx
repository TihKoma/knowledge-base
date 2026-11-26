import { Button, Label } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import { contentFilterModel, useContentFilterStore } from 'entities/contentFilter';
import { TEST_ID } from 'shared/constants/testId';

import { useTranslation } from '../../lib';
import { showContentFilterModal } from '../ContentFilterModal';

import s from './ContentFilterButton.module.scss';

type TContentFilterButtonProps = {
  className?: string;
};

export const ContentFilterButton: FC<TContentFilterButtonProps> = (props) => {
  const { className } = props;
  const { t } = useTranslation();
  const login = useContentFilterStore((s) => s.user?.login);

  if (login) {
    return (
      <Label
        className={clsx(className, s.label)}
        size={'m'}
        type={'close'}
        interactive
        value={`${login}@`}
        onCloseClick={() => contentFilterModel.reset()}
        onClick={() => showContentFilterModal()}
        qa={TEST_ID.contentFilter.button}
      >
        {t('buttonLabel')}
      </Label>
    );
  }

  return (
    <Button
      className={className}
      size={'l'}
      view={'outlined'}
      onClick={() => showContentFilterModal()}
      qa={TEST_ID.contentFilter.button}
    >
      {t('buttonLabel')}
    </Button>
  );
};
