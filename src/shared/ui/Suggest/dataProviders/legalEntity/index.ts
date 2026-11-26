import type { TDataProvider } from '../../types';

import { RenderMenu } from './RenderMenu';
import { fetchOptions } from './fetchOptions';
import type { TLegalEntitySuggestValue } from './types';

export const legalEntity: TDataProvider<TLegalEntitySuggestValue> = {
  fetchOptions,
  RenderMenu,
  enableEmptySearch: true,
  searchDebounce: 50,
};

export { getLegalEntitySuggestValue } from './helpers';
export { type TLegalEntitySuggestValue } from './types';
