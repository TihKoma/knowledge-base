import { Popup, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { useRef, useState } from 'react';

import { DefaultErrorScreen, DefaultRenderMenu, useSearchOptions } from 'shared/ui/Suggest/@x/SuggestPopup';

import { SuggestPopupContent, SuggestPopupRenderValues, SuggestPopupTrigger } from './components';
import { DEFAULT_ON_CHANGE, DEFAULT_VALUE } from './constants';
import { useDraftSelection } from './hooks';
import { type TErrorScreenProps, type TSuggestBaseValue, type TSuggestPopupProps } from './types';

import s from './SuggestPopup.module.scss';

export const SuggestPopup = <T extends TSuggestBaseValue>(props: TSuggestPopupProps<T>) => {
  const {
    className,
    value = DEFAULT_VALUE,
    onChange = DEFAULT_ON_CHANGE,
    fetchOptions,
    decorateOptions,
    RenderValues = SuggestPopupRenderValues<T>,
    RenderMenu = DefaultRenderMenu<T>,
    ErrorScreen = DefaultErrorScreen as React.FC<TErrorScreenProps>,
    searchDebounce = 250,
    enableEmptySearch,
    paginationStartIndex,
    multiple,
    disabled,
    placeholder,
    triggerText,
    error: errorMessage,
    onBlur,
    qa,
  } = props;

  const triggerRef = useRef<HTMLButtonElement>(null);
  const [search, setSearch] = useState('');

  const { draftValue, setDraftValue, isOpen, open, save, cancel } = useDraftSelection({
    committedValue: value,
    onCommit: onChange,
  });

  const { options, isLoading, isEmpty, error, pagination, getNextPage, debouncedSearch } = useSearchOptions({
    search,
    fetchOptions: (s, page) => fetchOptions(s, draftValue, page),
    enableEmptySearch,
    isActive: isOpen,
    debounceMs: searchDebounce,
    paginationStartIndex,
  });
  const decoratedOptions = decorateOptions?.(options, draftValue) ?? options;

  const handleOpen = () => {
    if (disabled) return;

    setSearch('');
    open();
  };

  const handleSave = () => {
    save();
    setSearch('');
    onBlur?.();
  };

  const handleCancel = () => {
    cancel();
    setSearch('');
    onBlur?.();
  };

  const handleDraftChange = (newValue: T[]) => {
    if (multiple) {
      setDraftValue(newValue);
    } else {
      setDraftValue(newValue.length > 0 ? [newValue.at(-1)!] : []);
    }
  };

  const handleRemoveTag = (newValue: T[]) => {
    onChange(newValue);
  };

  const isErrorState = errorMessage !== undefined;
  const hasValues = value.length > 0;

  return (
    <div className={clsx(s.container, className)} data-qa={qa}>
      <div className={clsx(s.tags, { [s.error]: isErrorState })}>
        <RenderValues value={value} onChange={handleRemoveTag} />
        <SuggestPopupTrigger
          ref={triggerRef}
          hasValues={hasValues}
          disabled={disabled}
          triggerText={triggerText}
          onClick={handleOpen}
        />
      </div>

      {errorMessage ? (
        <Text as={'div'} variant={'body-1'} color={'danger'} className={s.errorMessage}>
          {errorMessage}
        </Text>
      ) : null}

      <Popup
        role={'dialog'}
        open={isOpen}
        anchorElement={triggerRef.current}
        placement={hasValues ? 'bottom' : 'bottom-start'}
        onOpenChange={(open) => {
          if (!open) {
            handleCancel();
          }
        }}
      >
        <SuggestPopupContent
          search={search}
          onSearchChange={setSearch}
          onSave={handleSave}
          placeholder={placeholder}
          isLoading={isLoading}
          isEmpty={isEmpty}
          enableEmptySearch={enableEmptySearch}
          error={error}
          options={decoratedOptions}
          draftValue={draftValue}
          onDraftChange={handleDraftChange}
          debouncedSearch={debouncedSearch}
          pagination={pagination}
          getNextPage={getNextPage}
          RenderMenu={RenderMenu}
          ErrorScreen={ErrorScreen}
        />
      </Popup>
    </div>
  );
};
