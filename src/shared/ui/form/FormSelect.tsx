import { Select, type SelectProps } from '@gravity-ui/uikit';
import { type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { useErrorMessage } from './useErrorMessage';

type TFormSelectProps<FormState extends FieldValues> = {
  name: FieldPath<FormState>;
  multiple?: boolean;
} & Omit<SelectProps, 'name' | 'value' | 'onUpdate' | 'multiple'>;

const toArrayValue = (value: unknown, multiple: boolean): string[] => {
  if (multiple) {
    if (Array.isArray(value)) {
      return value;
    }

    if (value) {
      return [value as string];
    }

    return [];
  } else {
    if (Array.isArray(value)) {
      return value.length > 0 ? [value[0]] : [];
    }

    if (value) {
      return [value as string];
    }

    return [];
  }
};

export const FormSelect = <FormState extends FieldValues>(props: TFormSelectProps<FormState>) => {
  const { name, multiple = false, ...restProps } = props;

  const {
    field: { ref, value, onChange, ...fieldProps },
  } = useController({ name });
  const transformedValue = toArrayValue(value, multiple);
  const handleUpdate = (newValue: string[]) => {
    if (multiple) {
      onChange(newValue);
    } else {
      onChange(newValue?.[0] ?? '');
    }
  };
  const error = useErrorMessage(name);

  return (
    <Select
      {...restProps}
      {...fieldProps}
      multiple={multiple}
      value={transformedValue}
      onUpdate={handleUpdate}
      errorMessage={error}
      validationState={error ? 'invalid' : undefined}
      errorPlacement={'inside'}
    />
  );
};
