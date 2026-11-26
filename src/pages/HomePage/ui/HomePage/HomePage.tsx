import { ActionBar } from '@gravity-ui/navigation';
import { type FC, useEffect } from 'react';

import { treeModel } from 'entities/tree';
import { ContentFilterButton } from 'features/ContentFilter';
import { Header } from 'shared/ui/Header';
import { Logo } from 'shared/ui/Logo';

import { useTranslation } from '../../lib';

import s from './HomePage.module.scss';

export const HomePage: FC = () => {
  const { t } = useTranslation();

  useEffect(() => {
    treeModel.selectKey(null);
  }, []);

  return (
    <div className={s.container}>
      <Header title={t('title')}>
        <ActionBar.Item>
          <ContentFilterButton />
        </ActionBar.Item>
      </Header>

      <div className={s.content}>
        <Logo size={120} />
      </div>
    </div>
  );
};
