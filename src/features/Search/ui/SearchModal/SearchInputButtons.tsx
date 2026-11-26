import { ArrowUturnCwLeft, Xmark } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { FeatureFlag, useFeatureFlag } from 'entities/user';

import { searchLogger, useTranslation } from '../../lib';
import { useSearchStore } from '../../model';

import { useIsAiSearchDisabled } from './hooks';

import s from './SearchModal.module.scss';

export const SearchInputButtons: FC = () => {
  const { t } = useTranslation();
  const { value, runAiSearch, runSearchImmediate, setValue, results, aiSearch } = useSearchStore();
  const isAiSearchButtonDisabled = useIsAiSearchDisabled();
  const isSearchOnTypeEnabled = useFeatureFlag(FeatureFlag.USE_SEARCH_ON_TYPE);

  return (
    <div className={s.inputEndContent}>
      {value.length > 0 ? (
        <Button size={'s'} view={'flat-secondary'} onClick={() => setValue('')}>
          <Icon data={Xmark} />
        </Button>
      ) : null}
      {!isSearchOnTypeEnabled && (
        <Button
          size={'s'}
          view={'action'}
          className={s.searchButton}
          disabled={!value.trim() || results.isLoading || aiSearch.isLoading}
          onClick={() => {
            runSearchImmediate();
            runAiSearch();
            searchLogger.setAiSearchState();
          }}
        >
          {t('findButton')}
          <Icon data={ArrowUturnCwLeft} size={12} />
        </Button>
      )}
      {isSearchOnTypeEnabled ? (
        <Button
          size={'s'}
          view={'action'}
          onClick={() => {
            runAiSearch();
            searchLogger.setAiSearchState();
          }}
          className={s.searchButton}
          disabled={isAiSearchButtonDisabled}
        >
          {t('runAiSearch')}
          <Icon data={ArrowUturnCwLeft} size={12} />
        </Button>
      ) : null}
    </div>
  );
};
