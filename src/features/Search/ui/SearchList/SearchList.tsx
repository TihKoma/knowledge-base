import { Skeleton, Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { useTranslation } from '../../lib';
import { type TSearchItemV2 } from '../../model';

import { SearchListItem } from './SearchListItem';
import { StatusScreen } from './StatusScreen';

import s from './SearchList.module.scss';

export type TSearchListProps = {
  label?: string;
  items: TSearchItemV2[];
  isLoading: boolean;
  error?: unknown | null;
  onItemClick: (item: TSearchItemV2, event: { ctrlKey: boolean; metaKey: boolean }) => void;
  skeletonCount?: number;
  emptyStateTitle?: string;
  emptyStateDescription?: string;
};

export const SearchList: FC<TSearchListProps> = (props) => {
  const {
    label,
    isLoading,
    error,
    items,
    onItemClick,
    skeletonCount = 6,
    emptyStateTitle,
    emptyStateDescription,
  } = props;
  const { t } = useTranslation();

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className={s.loaderContainer}>
          {Array.from({ length: skeletonCount }).map((_, idx) => (
            <Skeleton className={s.loaderItem} key={idx} />
          ))}
        </div>
      );
    }

    if (error) {
      return <StatusScreen title={t('errorTitle')} description={t('errorDescription')} />;
    }

    if (items.length === 0) {
      const title = emptyStateTitle ?? t('notFoundTitle');
      const description = emptyStateDescription ?? t('notFoundDescription');

      return <StatusScreen title={title} description={description} />;
    }

    return items.map((item, idx) => (
      <SearchListItem key={item.id} idx={idx} item={item} onClick={(event) => onItemClick(item, event)} />
    ));
  };

  return (
    <div className={s.container}>
      {label ? (
        <Text variant={'subheader-1'} className={s.label} color={'hint'}>
          {label}
        </Text>
      ) : null}

      {renderContent()}
    </div>
  );
};
