import { TextInput } from '@gravity-ui/uikit';
import { type FC, type KeyboardEvent } from 'react';

import { FeatureFlag, useFeatureFlag } from 'entities/user';
import SearchIcon from 'shared/icons/search_16.svg?react';

import { searchLogger, useTranslation } from '../../lib';
import { useSearchStore } from '../../model';

import { SearchInputButtons } from './SearchInputButtons';
import { useInputAutofocus, useIsAiSearchDisabled } from './hooks';

import s from './SearchModal.module.scss';

export const SearchInput: FC = () => {
  const { t } = useTranslation();
  const ref = useInputAutofocus();
  const { value, runAiSearch, runSearchImmediate, setValue } = useSearchStore();
  const isSearchOnTypeEnabled = useFeatureFlag(FeatureFlag.USE_SEARCH_ON_TYPE);
  const isAiSearchDisabled = useIsAiSearchDisabled();

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') {
      return;
    }

    if (isSearchOnTypeEnabled) {
      if (!isAiSearchDisabled) {
        runAiSearch();
        searchLogger.setAiSearchState();
      }
    } else if (value.trim()) {
      runSearchImmediate();
      runAiSearch();
      searchLogger.setAiSearchState();
    }
  };

  return (
    <TextInput
      controlRef={ref}
      className={s.input}
      controlProps={{ className: s.inputControl }}
      onKeyDown={handleKeyDown}
      startContent={
        <div className={s.icon}>
          <SearchIcon />
        </div>
      }
      endContent={<SearchInputButtons />}
      size={'xl'}
      view={'clear'}
      placeholder={t('searchPlaceholder')}
      value={value}
      onUpdate={setValue}
    />
  );
};
