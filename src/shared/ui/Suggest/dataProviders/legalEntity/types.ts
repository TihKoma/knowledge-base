import type { TAudience } from 'entities/question/api';

import type { TSuggestBaseValue } from '../../types';

export type TLegalEntitySuggestValue = TSuggestBaseValue & TAudience;
export type TOption = TLegalEntitySuggestValue & {
  children?: TLegalEntitySuggestValue[];
  isVirtualGroup?: boolean;
};
