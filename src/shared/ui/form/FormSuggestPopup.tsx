import { type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { SuggestPopup, type TSuggestPopupProps } from '../SuggestPopup';

import { useErrorMessage } from './useErrorMessage';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TFormSuggestPopup<FormState extends FieldValues> = Omit<TSuggestPopupProps<any>, 'value' | 'onChange'> & {
  name: FieldPath<FormState>;
};

export const FormSuggestPopup = <FormState extends FieldValues>(props: TFormSuggestPopup<FormState>) => {
  const { name, ...restProps } = props;
  const {
    field: { value, disabled, onChange, onBlur },
  } = useController({ name });
  const isDisabled = restProps.disabled || disabled;
  const error = useErrorMessage(name);

  return (
    <SuggestPopup
      {...restProps}
      onChange={onChange}
      onBlur={onBlur}
      value={value}
      disabled={isDisabled}
      error={error}
    />
  );
};
