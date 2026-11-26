import { type TSuggestBaseValue } from 'shared/ui/Suggest/@x/SuggestPopup';

export type TStaffUserSuggestValue = TSuggestBaseValue & {
  login: string;
  fullName: string;
  departmentName?: string;
};
