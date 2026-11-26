import { createTypedFormComponents } from 'shared/ui/form';

import { type TFolderForm } from '../../model';

export const { TextInput, TextArea, YfmEditor } = createTypedFormComponents<TFolderForm>();
