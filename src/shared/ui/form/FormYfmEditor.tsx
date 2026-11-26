import { type RefObject } from 'react';
import { type FieldPath, type FieldValues, useController } from 'react-hook-form';

import { type TYfmEditorProps, type TYfmEditorRef, YfmEditor } from '../YfmEditor';

import { useErrorMessage } from './useErrorMessage';

type TFormYfmEditorProps<FormState extends FieldValues> = {
  name: FieldPath<FormState>;
  editorRef?: RefObject<TYfmEditorRef | null>;
} & Omit<TYfmEditorProps, 'name'>;

export const FormYfmEditor = <FormState extends FieldValues>(props: TFormYfmEditorProps<FormState>) => {
  const { name, editorRef, ...restProps } = props;
  const { field } = useController({ name, disabled: restProps.disabled });
  const error = useErrorMessage(name);

  return (
    <YfmEditor
      {...restProps}
      ref={editorRef}
      error={error}
      disabled={field.disabled}
      value={field.value}
      onChange={(value) => {
        if (value !== field.value) {
          field.onChange(value);
        }
      }}
    />
  );
};
