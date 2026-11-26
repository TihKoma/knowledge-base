import { Skeleton } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import { TEST_ID } from 'shared/constants/testId';

import s from './FolderPageSkeleton.module.scss';

export type TFolderPageSkeletonProps = {
  className?: string;
};

export const FolderPageSkeleton: FC<TFolderPageSkeletonProps> = ({ className }) => {
  return (
    <div className={clsx(s.container, className)} data-qa={TEST_ID.folderPage.skeleton}>
      <Skeleton className={s.breadcrumbsSkeleton} />
      <Skeleton className={s.headerSkeleton} />

      <div className={s.descriptionSkeleton}>
        <Skeleton className={s.descriptionSkeletonTitle} />
        {Array.from({ length: 7 }).map((_, index) => (
          <Skeleton key={index} className={s.descriptionSkeletonText} />
        ))}
      </div>
    </div>
  );
};
