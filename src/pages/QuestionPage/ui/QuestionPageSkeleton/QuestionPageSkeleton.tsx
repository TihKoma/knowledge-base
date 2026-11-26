import { Skeleton } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import s from './QuestionPageSkeleton.module.scss';

export type TQuestionPageSkeletonProps = {
  className?: string;
};

export const QuestionPageSkeleton: FC<TQuestionPageSkeletonProps> = ({ className }) => {
  return (
    <div className={clsx(s.container, className)}>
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
