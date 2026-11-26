import { Checkbox, type CheckboxProps } from '@gravity-ui/uikit';
import { type FieldPath, type FieldValues, useController } from 'react-hook-form';

type TFormCheckboxProps<FormState extends FieldValues> = {
  name: FieldPath<FormState>;
} & Omit<CheckboxProps, 'name' | 'checked' | 'onUpdate'>;

export const FormCheckbox = <FormState extends FieldValues>(props: TFormCheckboxProps<FormState>) => {
  const { name, ...restProps } = props;

  const {
    field: { ref, value, onChange, ...controllerProps },
  } = useController({ name });

  return (
    <Checkbox
      {...restProps}
      {...controllerProps}
      checked={Boolean(value)}
      onUpdate={(value_) => onChange(value_)}
      ref={ref}
    />
  );
};
