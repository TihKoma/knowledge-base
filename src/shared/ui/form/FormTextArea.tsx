import { TextArea, type TextAreaProps } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { useErrorMessage } from './useErrorMessage';

import s from './Form.module.scss';

type TNoteView = 'outside' | 'inside';

type TFormTextAreaProps<FormState extends FieldValues> = {
  name: FieldPath<FormState>;
  maximumLength?: number;
  noteView?: TNoteView;
  hint?: string;
} & Omit<TextAreaProps, 'name' | 'error' | 'errorMessage' | 'validationState'>;

export const FormTextArea = <FormState extends FieldValues>(props: TFormTextAreaProps<FormState>) => {
  const { name, maximumLength, noteView = 'outside', hint, className, ...restProps } = props;
  const {
    field: { ref, value = '', ...formProps },
  } = useController({ name });
  const error = useErrorMessage(name);

  const isHintMode = Boolean(hint && !error);

  return (
    <TextArea
      {...formProps}
      className={clsx(s.textArea, className, {
        [s.overLength]: maximumLength && value.length > maximumLength,
        [s.insideNote]: noteView === 'inside',
        [s.hasHint]: isHintMode,
      })}
      size={'l'}
      {...restProps}
      value={value}
      note={maximumLength ? `${value.trim().length}/${maximumLength}` : null}
      ref={ref}
      errorMessage={isHintMode ? hint : error}
      validationState={error || hint ? 'invalid' : undefined}
    />
  );
};
