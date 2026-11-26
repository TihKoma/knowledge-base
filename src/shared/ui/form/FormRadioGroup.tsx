import { RadioGroup, type RadioGroupProps } from '@gravity-ui/uikit';
import { type FieldPath, type FieldValues, useController } from 'react-hook-form';

type TFormRadioGroupProps<FormState extends FieldValues> = {
  name: FieldPath<FormState>;
} & Omit<RadioGroupProps, 'name' | 'value' | 'onUpdate'>;

export const FormRadioGroup = <FormState extends FieldValues>(props: TFormRadioGroupProps<FormState>) => {
  const { name, ...restProps } = props;

  const {
    field: { ref, value, onChange, ...controllerProps },
  } = useController({ name });

  return (
    <RadioGroup {...restProps} {...controllerProps} value={value} onUpdate={(value_) => onChange(value_)} ref={ref} />
  );
};
