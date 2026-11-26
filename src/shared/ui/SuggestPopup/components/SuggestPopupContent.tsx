import { Button, Spin, Text, TextInput } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { useTranslation } from '../SuggestPopup.i18n';
import { type TErrorScreenProps, type TPaginationInfo, type TRenderMenuProps, type TSuggestBaseValue } from '../types';

import s from './SuggestPopupContent.module.scss';

type TSuggestPopupContentProps<T extends TSuggestBaseValue> = {
  search: string;
  onSearchChange: (value: string) => void;
  onSave: () => void;
  placeholder?: string;
  isLoading: boolean;
  isEmpty: boolean;
  enableEmptySearch?: boolean;
  error: Error | null;
  options: T[];
  draftValue: T[];
  onDraftChange: (value: T[]) => void;
  debouncedSearch: string;
  pagination: TPaginationInfo | null;
  getNextPage: () => void;
  RenderMenu: FC<TRenderMenuProps<T>>;
  ErrorScreen: FC<TErrorScreenProps>;
};

export const SuggestPopupContent = <T extends TSuggestBaseValue>(props: TSuggestPopupContentProps<T>) => {
  const {
    search,
    onSearchChange,
    onSave,
    placeholder,
    isLoading,
    isEmpty,
    enableEmptySearch,
    error,
    options,
    draftValue,
    onDraftChange,
    debouncedSearch,
    pagination,
    getNextPage,
    RenderMenu,
    ErrorScreen,
  } = props;
  const { t } = useTranslation();

  const isSearchEmpty = search.trim().length === 0;
  const isSearchChanged = search !== debouncedSearch;
  const isSearchPending = !enableEmptySearch && isSearchEmpty;
  const showStartTypingHint = isSearchPending || (isEmpty && isSearchEmpty);
  const showError = !showStartTypingHint && !isSearchChanged && error;
  const isRenderMenu = !isLoading && !showError;

  return (
    <div className={s.content}>
      <div className={s.searchPanel}>
        <TextInput
          autoFocus
          placeholder={placeholder ?? t('searchPlaceholder')}
          value={search}
          onUpdate={onSearchChange}
          size={'m'}
        />
      </div>

      <div className={s.listPanel}>
        {isLoading ? (
          <div className={s.loader}>
            <Spin size={'xl'} />
          </div>
        ) : null}

        {showError ? <ErrorScreen error={error} /> : null}

        {Boolean(isRenderMenu && !isEmpty) && (
          <RenderMenu
            search={debouncedSearch}
            options={options}
            value={draftValue}
            onChange={onDraftChange}
            pagination={pagination}
            getNextPage={getNextPage}
          />
        )}

        {Boolean((isRenderMenu && isEmpty) || showStartTypingHint) && (
          <Text variant={'body-1'} color={showStartTypingHint ? 'secondary' : undefined} className={s.emptyMenu}>
            {showStartTypingHint ? t('startTypingHint') : t('emptyMenu')}
          </Text>
        )}
      </div>

      <div className={s.savePanel}>
        <Button view={'action'} size={'l'} width={'max'} onClick={onSave}>
          {t('save')}
        </Button>
      </div>
    </div>
  );
};
