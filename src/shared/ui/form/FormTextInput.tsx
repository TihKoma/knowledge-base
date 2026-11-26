import { TextInput, type TextInputProps } from '@gravity-ui/uikit';
import { type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { useErrorMessage } from './useErrorMessage';

type TFormTextInputProps<FormState extends FieldValues> = {
  name: FieldPath<FormState>;
} & Omit<TextInputProps, 'name'>;

export const FormTextInput = <FormState extends FieldValues>(props: TFormTextInputProps<FormState>) => {
  const { name, ...restProps } = props;
  const {
    field: { ref, value = '', ...formProps },
  } = useController({ name });
  const error = useErrorMessage(name);

  return <TextInput autoComplete={'off'} {...restProps} {...formProps} value={value} ref={ref} error={error} />;
};
