import { Popup, Spin, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useRef, useState } from 'react';

import { type TPaginatedResponse } from 'shared/types';

import {
  DefaultErrorScreen,
  DefaultRenderMenu,
  DefaultRenderValues,
  EmptyMenu,
  type TErrorScreenProps,
  type TRenderMenuProps,
  type TRenderValuesProps,
} from './components';
import { DEFAULT_ON_CHANGE, DEFAULT_VALUE } from './constants';
import { useSearchOptions } from './hooks';
import { type TSuggestBaseValue } from './types';

import s from './Suggest.module.scss';

export type TSuggestProps<T extends TSuggestBaseValue> = {
  className?: string;
  value?: T[];
  onChange?: (value: T[]) => void;
  // Позволяет выполнять запросы с пустым текстовым запросом
  enableEmptySearch?: boolean;
  fetchOptions: (search: string, value: T[], page: number) => Promise<T[] | TPaginatedResponse<T>>;
  RenderValues?: FC<TRenderValuesProps<T>>;
  RenderMenu?: FC<TRenderMenuProps<T>>;
  ErrorScreen?: FC<TErrorScreenProps>;
  searchDebounce?: number;
  multiple?: boolean;
  onBlur?: () => void;
  disabled?: boolean;
  placeholder?: string;
  error?: string;
  qa?: string;
};

// eslint-disable-next-line complexity
export const Suggest = <T extends TSuggestBaseValue>(props: TSuggestProps<T>) => {
  const {
    className,
    value = DEFAULT_VALUE,
    onChange = DEFAULT_ON_CHANGE,
    fetchOptions,
    RenderValues = DefaultRenderValues<T>,
    RenderMenu = DefaultRenderMenu<T>,
    ErrorScreen = DefaultErrorScreen,
    searchDebounce = 250,
    onBlur,
    disabled,
    multiple,
    enableEmptySearch,
    placeholder,
    error: errorMessage,
    qa,
  } = props;
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sizerRef = useRef<HTMLSpanElement>(null);
  const [isSuggestOpen, setIsSuggestOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [search, setSearch] = useState('');
  const isErrorState = errorMessage !== undefined;

  const { options, isLoading, isEmpty, error, pagination, getNextPage, debouncedSearch } = useSearchOptions({
    search,
    fetchOptions: (search, page) => fetchOptions(search, value, page),
    enableEmptySearch,
    isActive: isSuggestOpen,
    debounceMs: searchDebounce,
  });

  const isRenderMenu = !isLoading && !error;
  const hasSearch = enableEmptySearch ? true : search.trim().length > 0;
  const isPopupOpen = !disabled && hasSearch && isSuggestOpen;
  const handleChange = (value: T[]) => {
    if (multiple) {
      return onChange(value);
    }

    onChange(value.length > 0 ? [value.at(-1)!] : []);
  };

  return (
    <div className={clsx(s.container, className)} data-qa={qa}>
      <div
        className={clsx(s.inputContainer, { [s.focused]: isFocused, [s.error]: isErrorState })}
        ref={containerRef}
        onClick={() => inputRef.current?.focus()}
      >
        <RenderValues value={value} onChange={handleChange} />

        <Text className={s.sizer} variant={'body-1'} ref={sizerRef}>
          {search || <>&nbsp;</>}
        </Text>

        <input
          style={{ width: sizerRef.current?.offsetWidth ?? 20 }}
          placeholder={value.length > 0 ? undefined : placeholder}
          className={s.input}
          ref={inputRef}
          type={'text'}
          disabled={disabled}
          onFocus={() => {
            setIsFocused(true);
            setIsSuggestOpen(true);
          }}
          onBlur={() => {
            setIsFocused(false);
            onBlur?.();
          }}
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setIsSuggestOpen(true);
          }}
        />
      </div>

      <Popup
        className={s.popup}
        open={isPopupOpen}
        returnFocus={false}
        anchorElement={containerRef.current}
        placement={'bottom'}
        style={{ width: containerRef.current?.clientWidth }}
        onOpenChange={setIsSuggestOpen}
      >
        {isLoading ? (
          <div className={s.loader}>
            <Spin size={'xl'} />
          </div>
        ) : null}

        {error ? <ErrorScreen error={error} /> : null}

        {Boolean(isRenderMenu && !isEmpty) && (
          <RenderMenu
            search={debouncedSearch}
            options={options}
            value={value}
            pagination={pagination}
            getNextPage={getNextPage}
            onChange={(value) => {
              setSearch('');
              handleChange(value);
              setIsSuggestOpen(false);
              inputRef.current?.focus();
            }}
          />
        )}

        {Boolean(isRenderMenu && isEmpty) && <EmptyMenu />}
      </Popup>

      {errorMessage ? (
        <Text as={'div'} variant={'body-1'} color={'danger'} className={s.errorMessage}>
          {errorMessage}
        </Text>
      ) : null}
    </div>
  );
};
