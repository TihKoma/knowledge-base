import { NumberInput, type NumberInputProps } from '@gravity-ui/uikit';
import { type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { useErrorMessage } from './useErrorMessage';

type TFormNumberInputProps<FormState extends FieldValues> = {
  name: FieldPath<FormState>;
} & Omit<NumberInputProps, 'name'>;

export const FormNumberInput = <FormState extends FieldValues>(props: TFormNumberInputProps<FormState>) => {
  const { name, ...restProps } = props;
  const {
    field: { ref, value = null, onChange, ...formProps },
  } = useController({ name });
  const error = useErrorMessage(name);

  return (
    <NumberInput
      autoComplete={'off'}
      {...restProps}
      {...formProps}
      value={value}
      onUpdate={(value) => onChange(value)}
      ref={ref}
      errorMessage={error}
      validationState={error === undefined ? undefined : 'invalid'}
    />
  );
};
