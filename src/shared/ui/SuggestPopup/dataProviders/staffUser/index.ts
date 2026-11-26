import type { TDataProvider } from 'shared/ui/Suggest/@x/SuggestPopup';

import { StaffUserRenderMenu } from './StaffUserRenderMenu';
import { StaffUserRenderValues } from './StaffUserRenderValues';
import { fetchOptions } from './fetchOptions';
import type { TStaffUserSuggestValue } from './types';

export const staffUser: TDataProvider<TStaffUserSuggestValue> = {
  fetchOptions,
  RenderMenu: StaffUserRenderMenu,
  RenderValues: StaffUserRenderValues,
  enableEmptySearch: true,
  paginationStartIndex: 0,
};
