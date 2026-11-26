import { SegmentedRadioGroup, type SegmentedRadioGroupProps, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { useErrorMessage } from './useErrorMessage';

import s from './Form.module.scss';

type TFormSegmentedRadioGroupProps<FormState extends FieldValues> = {
  name: FieldPath<FormState>;
} & Omit<SegmentedRadioGroupProps, 'name'>;

export const FormSegmentedRadioGroup = <FormState extends FieldValues>(
  props: TFormSegmentedRadioGroupProps<FormState>,
) => {
  const { name, className, ...restProps } = props;
  const {
    field: { ref, ...formProps },
  } = useController({ name });
  const error = useErrorMessage(name);

  return (
    <div className={className}>
      <SegmentedRadioGroup
        {...restProps}
        {...formProps}
        ref={ref}
        className={clsx({ [s.radioGroupError]: Boolean(error) })}
      />
      {Boolean(error) && (
        <Text as={'div'} variant={'body-1'} color={'danger'} className={s.errorMessage}>
          {error}
        </Text>
      )}
    </div>
  );
};
