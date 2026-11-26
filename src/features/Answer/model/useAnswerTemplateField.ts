import {
  type TAnswerTemplateField,
  isAnswerTemplateFieldDisabled,
  isAnswerTemplateFieldRequired,
  isAnswerTemplateFieldVisible,
} from './answerTemplateConfig';
import { useAnswerTemplateContext } from './answerTemplateConfigContext';
import { type TAnswerFormState } from './types';

export type TUseAnswerTemplateFieldResult = {
  isVisible: boolean;
  isDisabled: boolean;
  isRequired: boolean;
  resolveValue: <K extends keyof TAnswerFormState>(
    formField: K,
    value: TAnswerFormState[K],
    isEditMode?: boolean,
  ) => TAnswerFormState[K];
};

export const useAnswerTemplateField = (field: TAnswerTemplateField): TUseAnswerTemplateFieldResult => {
  const { activeConfig } = useAnswerTemplateContext();

  const isVisible = isAnswerTemplateFieldVisible(activeConfig, field);
  const isDisabled = isAnswerTemplateFieldDisabled(activeConfig, field);
  const isRequired = isAnswerTemplateFieldRequired(activeConfig, field);

  const resolveValue = <K extends keyof TAnswerFormState>(
    formField: K,
    value: TAnswerFormState[K],
    isEditMode?: boolean,
  ): TAnswerFormState[K] => {
    if (!isEditMode || !isDisabled) {
      return value;
    }

    return (activeConfig.defaultValues[formField] ?? value) as TAnswerFormState[K];
  };

  return { isVisible, isDisabled, isRequired, resolveValue };
};
