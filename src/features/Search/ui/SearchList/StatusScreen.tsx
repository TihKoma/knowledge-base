import { Text } from '@gravity-ui/uikit';
import { type FC, type ReactNode } from 'react';

import s from './SearchList.module.scss';

export type TStatusScreen = {
  title: string;
  description: string;
  illustration?: ReactNode;
};

export const StatusScreen: FC<TStatusScreen> = (props) => {
  const { title, description, illustration } = props;

  return (
    <div className={s.statusScreen}>
      {illustration ? <div className={s.illustration}>{illustration}</div> : null}
      <div className={s.statusScreenText}>
        <Text variant={'subheader-3'}>{title}</Text>
        <Text variant={'body-1'} color={'secondary'}>
          {description}
        </Text>
      </div>
    </div>
  );
};
