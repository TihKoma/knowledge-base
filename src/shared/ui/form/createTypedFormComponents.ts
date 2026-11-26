import { type FieldValues } from 'react-hook-form';

import { FormCheckbox } from './FormCheckbox';
import { FormErrors } from './FormErrors';
import { FormNumberInput } from './FormNumberInput';
import { FormRadioGroup } from './FormRadioGroup';
import { FormSegmentedRadioGroup } from './FormSegmentedRadioGroup';
import { FormSelect } from './FormSelect';
import { FormSuggest } from './FormSuggest';
import { FormSuggestPopup } from './FormSuggestPopup';
import { FormTextArea } from './FormTextArea';
import { FormTextInput } from './FormTextInput';
import { FormYfmEditor } from './FormYfmEditor';

export const createTypedFormComponents = <FormState extends FieldValues>() => {
  return {
    TextInput: FormTextInput<FormState>,
    NumberInput: FormNumberInput<FormState>,
    TextArea: FormTextArea<FormState>,
    RadioGroup: FormRadioGroup<FormState>,
    Select: FormSelect<FormState>,
    Checkbox: FormCheckbox<FormState>,
    YfmEditor: FormYfmEditor<FormState>,
    SegmentedRadioGroup: FormSegmentedRadioGroup<FormState>,
    Suggest: FormSuggest<FormState>,
    SuggestPopup: FormSuggestPopup<FormState>,
    Errors: FormErrors,
  };
};
