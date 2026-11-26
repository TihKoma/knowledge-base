import { type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { Suggest, type TSuggestProps } from '../Suggest';

import { useErrorMessage } from './useErrorMessage';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TFormSuggest<FormState extends FieldValues> = Omit<TSuggestProps<any>, 'value' | 'onChange'> & {
  name: FieldPath<FormState>;
};

export const FormSuggest = <FormState extends FieldValues>(props: TFormSuggest<FormState>) => {
  const { name, ...restProps } = props;
  const {
    field: { value, disabled, onChange, onBlur },
  } = useController({ name });
  const isDisabled = restProps.disabled || disabled;
  const error = useErrorMessage(name);

  return (
    <Suggest {...restProps} onChange={onChange} onBlur={onBlur} value={value} disabled={isDisabled} error={error} />
  );
};
