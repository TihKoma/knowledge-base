import type { FC } from 'react';

import type {
  TFetchOptions,
  TRenderMenuProps,
  TRenderValuesProps,
  TSuggestBaseValue,
} from 'shared/ui/Suggest/@x/SuggestPopup';

export type TErrorScreenProps = {
  error: Error;
};

export type TSuggestPopupProps<T extends TSuggestBaseValue> = {
  className?: string;
  value?: T[];
  onChange?: (value: T[]) => void;
  fetchOptions: TFetchOptions<T>;
  decorateOptions?: (options: T[], draftValue: T[]) => T[];
  RenderValues?: FC<TRenderValuesProps<T>>;
  RenderMenu?: FC<TRenderMenuProps<T>>;
  ErrorScreen?: FC<TErrorScreenProps>;
  enableEmptySearch?: boolean;
  searchDebounce?: number;
  paginationStartIndex?: number;
  multiple?: boolean;
  disabled?: boolean;
  placeholder?: string;
  triggerText?: string;
  error?: string;
  onBlur?: () => void;
  qa?: string;
};

export {
  type TDataProvider,
  type TPaginationInfo,
  type TRenderMenuProps,
  type TFetchOptions,
  type TSuggestBaseValue,
  type TRenderValuesProps,
} from 'shared/ui/Suggest/@x/SuggestPopup';
