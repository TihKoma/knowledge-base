import { createTypedFormComponents } from 'shared/ui/form';

import { type TCreateFolderForm } from '../model';

export const { TextInput, TextArea } = createTypedFormComponents<TCreateFolderForm>();
