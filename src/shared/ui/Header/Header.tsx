import { ActionBar } from '@gravity-ui/navigation';
import { Button, Icon, Skeleton, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, type PropsWithChildren } from 'react';

import { treeLayoutStore } from 'app/layouts/TreeLayout/store';
import { TEST_ID } from 'shared/constants/testId';
import LayoutIcon from 'shared/icons/layout_16.svg?react';

import s from './Header.module.scss';

export type THeaderProps = PropsWithChildren & {
  className?: string;
  isLoading?: boolean;
  title?: string;
  testId?: string;
};

export const Header: FC<THeaderProps> = ({ className, isLoading, title, children, testId }) => {
  const handleToggleLeftSidebar = () => {
    treeLayoutStore.save((current) => {
      current.leftSidebarCollapsed = !current.leftSidebarCollapsed;
    });
  };

  return (
    <ActionBar className={clsx(s.container, className)} qa={testId}>
      <Button view={'outlined'} size={'l'} onClick={handleToggleLeftSidebar} qa={TEST_ID.layout.sidebarToggleButton}>
        <Icon data={LayoutIcon} />
      </Button>

      {isLoading ? (
        <Skeleton className={s.titleSkeleton} />
      ) : (
        <Text variant={'subheader-2'} ellipsis>
          {title}
        </Text>
      )}

      <ActionBar.Group pull={'right'}>{children}</ActionBar.Group>
    </ActionBar>
  );
};
