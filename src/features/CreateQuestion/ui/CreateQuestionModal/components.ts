import { createTypedFormComponents } from 'shared/ui/form';

import { type TCreateQuestionForm } from '../../model';

export const { SegmentedRadioGroup, TextInput, Suggest } = createTypedFormComponents<TCreateQuestionForm>();
