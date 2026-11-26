import { createTypedFormComponents } from 'shared/ui/form';

import { type TQuestionForm } from '../../model/types';

export const { TextInput, YfmEditor } = createTypedFormComponents<TQuestionForm>();
