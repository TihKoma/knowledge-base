import { Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { Logo } from 'shared/ui/Logo';

import s from './EmptyState.module.scss';

export type TEmptyStateProps = {
  title: string;
  description: string;
};

export const EmptyState: FC<TEmptyStateProps> = ({ title, description }) => {
  return (
    <div className={s.emptyState}>
      <Logo className={s.emptyIcon} size={32} />
      <Text variant={'subheader-3'} className={s.emptyTitle}>
        {title}
      </Text>
      <Text variant={'body-1'} className={s.emptyDescription}>
        {description}
      </Text>
    </div>
  );
};
