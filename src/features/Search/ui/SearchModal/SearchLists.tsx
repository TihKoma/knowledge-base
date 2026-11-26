import { type FC } from 'react';

import { Logo } from 'shared/ui/Logo';

import { searchLogger, useTranslation } from '../../lib';
import { type TSearchItemV2 } from '../../model';
import { AiSearchList } from '../AiSearchList';
import { SearchList } from '../SearchList';
import { StatusScreen } from '../SearchList/StatusScreen';

import { useIsAiSearchDisabled, useSearchListsState } from './hooks';
import { type TNavigationEvent } from './types';

import s from './SearchModal.module.scss';

type TSearchListsProps = {
  onItemClick: (item: TSearchItemV2, event: TNavigationEvent) => void;
};

export const SearchLists: FC<TSearchListsProps> = ({ onItemClick }) => {
  const { t } = useTranslation();
  const isAiSearchDisabled = useIsAiSearchDisabled();
  const {
    showInitialEmpty,
    showUnifiedEmptyState,
    showAiSearch,
    showSearchList,
    showHistory,
    historyItems,
    results,
    aiSearch,
  } = useSearchListsState();

  if (showInitialEmpty) {
    return (
      <div className={s.searchLists}>
        <StatusScreen
          illustration={<Logo size={72} />}
          title={t('initialEmptyTitle')}
          description={t('initialEmptyDescription')}
        />
      </div>
    );
  }

  if (showUnifiedEmptyState) {
    return (
      <div className={s.searchLists}>
        <StatusScreen title={t('notFoundTitle')} description={t('notFoundDescription')} />
      </div>
    );
  }

  return (
    <div className={s.searchLists}>
      {showAiSearch ? (
        <AiSearchList
          isLoading={aiSearch.isLoading}
          error={aiSearch.error}
          items={aiSearch.items ?? []}
          onItemClick={(item: TSearchItemV2, event: TNavigationEvent) => {
            onItemClick(item, event);
            searchLogger.completeAiSearch(item.id, aiSearch.items);
          }}
        />
      ) : null}
      {showSearchList ? (
        <SearchList
          label={t('searchKeywordsLabel')}
          items={results.items ?? []}
          isLoading={results.isLoading}
          error={results.error}
          onItemClick={(item: TSearchItemV2, event: TNavigationEvent) => {
            onItemClick(item, event);
            searchLogger.completeSimpleSearch(item.id);
          }}
          emptyStateTitle={t(isAiSearchDisabled ? 'notFoundTitle' : 'notFoundWithAiTitle')}
          emptyStateDescription={t(isAiSearchDisabled ? 'notFoundDescription' : 'notFoundWithAiDescription')}
        />
      ) : null}
      {showHistory ? (
        <SearchList
          label={t('searchHistoryLabel')}
          items={historyItems}
          isLoading={false}
          error={null}
          onItemClick={onItemClick}
        />
      ) : null}
    </div>
  );
};
