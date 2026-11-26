import { createTypedFormComponents } from 'shared/ui/form';

import { type TAnswerFormState } from '../../model';

export const { SuggestPopup, YfmEditor, TextArea, NumberInput, Select, Checkbox, SegmentedRadioGroup } =
  createTypedFormComponents<TAnswerFormState>();
