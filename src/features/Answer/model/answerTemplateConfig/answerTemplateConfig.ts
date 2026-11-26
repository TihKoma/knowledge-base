import {
  AnswerType,
  type TAnswerTemplate,
  type TAnswerTemplateFieldConfig,
  type TAnswerTemplateId,
  type TCreateAnswerPayload,
} from 'entities/question';

import { mapAnswerDataToFormState } from '../formatAnswerToFormData';
import { type TAnswerFormState } from '../types';

export type TAnswerTemplateField = Exclude<keyof TCreateAnswerPayload, 'answerType' | 'answerTemplateId'>;

export type TAnswerTemplateConfig = {
  type: AnswerType;
  name: string;
  answerTemplateId: TAnswerTemplateId | null;
  requiredFields: Partial<Record<TAnswerTemplateField, TAnswerTemplateFieldConfig>>;
  defaultValues: Partial<TAnswerFormState>;
  payloadDefaultValues: Partial<TCreateAnswerPayload>;
  disabled?: boolean;
};

export const DEFAULT_ANSWER_TEMPLATE_FIELD_CONFIG: TAnswerTemplateFieldConfig = {
  visible: true,
  required: false,
  disabled: false,
};

const QUICK_ANSWER_REQUIRED_FIELDS: Record<TAnswerTemplateField, TAnswerTemplateFieldConfig> = {
  responseTemplateRu: { visible: true, required: true },
  responseTemplateEn: { visible: true, required: true },
  internalResolution: { visible: true, required: false },
  editors: { visible: true, required: true },
  experts: { visible: true, required: true },
  macros: { visible: true, required: false },
  audiences: { visible: true, required: false },
  reviewPeriod: { visible: true, required: true },
  integrationWithHdportal: { visible: true, required: false },
  integrationWithAiAgent: { visible: true, required: false },
};

export const QUICK_ANSWER_TEMPLATE_CONFIG: TAnswerTemplateConfig = {
  type: AnswerType.QuickAnswer,
  name: '',
  answerTemplateId: null,
  requiredFields: QUICK_ANSWER_REQUIRED_FIELDS,
  defaultValues: {},
  payloadDefaultValues: {},
};

const getAnswerTypeBySlug = (slug: string): AnswerType | null => {
  return Object.values(AnswerType).includes(slug as AnswerType) ? (slug as AnswerType) : null;
};

export const getAnswerTemplateConfigs = (templates: TAnswerTemplate[], isEnabled: boolean): TAnswerTemplateConfig[] => {
  const templateByType = new Map<AnswerType, TAnswerTemplate>();

  if (isEnabled) {
    templates.forEach((template) => {
      const type = getAnswerTypeBySlug(template.slug);

      if (type && !templateByType.has(type)) {
        templateByType.set(type, template);
      }
    });
  }

  return Object.values(AnswerType).map((type) => {
    if (type === AnswerType.QuickAnswer) {
      return QUICK_ANSWER_TEMPLATE_CONFIG;
    }

    const template = templateByType.get(type);

    if (!template) {
      return {
        type,
        name: '',
        answerTemplateId: null,
        requiredFields: {},
        defaultValues: {},
        payloadDefaultValues: {},
        disabled: true,
      };
    }

    return {
      type,
      name: template.name,
      answerTemplateId: template.id,
      requiredFields: template.requiredFields,
      defaultValues: {
        answerType: type,
        answerTemplateId: template.id,
        ...mapAnswerDataToFormState(template.defaultValues),
      },
      payloadDefaultValues: template.defaultValues,
    };
  });
};

export const getAnswerTemplateConfig = (configs: TAnswerTemplateConfig[], type: AnswerType): TAnswerTemplateConfig => {
  const config = configs.find((config) => config.type === type);

  return config && !config.disabled ? config : QUICK_ANSWER_TEMPLATE_CONFIG;
};

const getAnswerTemplateFieldConfig = (
  config: TAnswerTemplateConfig,
  field: TAnswerTemplateField,
): TAnswerTemplateFieldConfig => {
  return { ...DEFAULT_ANSWER_TEMPLATE_FIELD_CONFIG, ...config.requiredFields[field] };
};

export const isAnswerTemplateFieldVisible = (config: TAnswerTemplateConfig, field: TAnswerTemplateField): boolean => {
  return getAnswerTemplateFieldConfig(config, field).visible;
};

export const isAnswerTemplateFieldDisabled = (config: TAnswerTemplateConfig, field: TAnswerTemplateField): boolean => {
  return Boolean(getAnswerTemplateFieldConfig(config, field).disabled);
};

export const isAnswerTemplateFieldRequired = (config: TAnswerTemplateConfig, field: TAnswerTemplateField): boolean => {
  const fieldConfig = getAnswerTemplateFieldConfig(config, field);

  return fieldConfig.visible && fieldConfig.required && !fieldConfig.disabled;
};

export const shouldUseAnswerTemplateDefault = (config: TAnswerTemplateConfig, field: TAnswerTemplateField): boolean => {
  const fieldConfig = getAnswerTemplateFieldConfig(config, field);

  return !fieldConfig.visible || Boolean(fieldConfig.disabled);
};
