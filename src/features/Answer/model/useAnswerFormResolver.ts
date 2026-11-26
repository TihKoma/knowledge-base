import { useResolver } from '@yandex-infradev/shared/form';
import { useShallow } from 'zustand/react/shallow';

import { AnswerType, useQuestionStore } from 'entities/question';

import { useTranslation } from '../lib';

import {
  type TAnswerTemplateField,
  getAnswerTemplateConfig,
  isAnswerTemplateFieldRequired,
} from './answerTemplateConfig';
import { FORM_STATE_DEFAULTS, compileReviewPeriodDays } from './formatAnswerToFormData';
import { type TAnswerFormPayload, type TAnswerFormState } from './types';
import { useAnswerTemplateConfigs } from './useAnswerTemplateConfigs';

type TFormFieldKey = Extract<TAnswerTemplateField, keyof TAnswerFormState>;

const isFormField = (field: TAnswerTemplateField): field is TFormFieldKey => field in FORM_STATE_DEFAULTS;

export const useAnswerFormResolver = () => {
  const { t } = useTranslation();
  const [allCountriesAudience, allSubdivisionsAudience] = useQuestionStore(
    useShallow((s) => [s.allCountriesAudience, s.allSubdivisionsAudience]),
  );
  const { configs: answerTemplateConfigs } = useAnswerTemplateConfigs();

  return useResolver<TAnswerFormState, TAnswerFormPayload>(
    (values, setError) => {
      const activeConfig = getAnswerTemplateConfig(answerTemplateConfigs, values.answerType ?? AnswerType.QuickAnswer);
      const requiredFields = (Object.keys(activeConfig.requiredFields) as TAnswerTemplateField[]).filter(
        (field): field is TFormFieldKey => isFormField(field) && isAnswerTemplateFieldRequired(activeConfig, field),
      );

      requiredFields.forEach((field) => {
        const value = values[field];
        let isEmpty = false;

        if (Array.isArray(FORM_STATE_DEFAULTS[field])) {
          isEmpty = Array.isArray(value) && value.length === 0;
        } else if (typeof value === 'string') {
          isEmpty = value.trim().length === 0;
        } else {
          isEmpty = value === undefined || value === null;
        }

        if (isEmpty) {
          setError(field, t('requiredField'));
        }
      });
    },
    (data) => {
      const audiences = [
        ...data.legalEntity.map(({ id }) => ({ id })),
        ...data.subdivision.map(({ key }) => ({ id: key })),
      ];

      if (data.legalEntity.length === 0 && allCountriesAudience) {
        audiences.push({ id: allCountriesAudience.id });
      }

      if (data.subdivision.length === 0 && allSubdivisionsAudience) {
        audiences.push({ id: allSubdivisionsAudience.id });
      }

      return {
        id: data.id,
        answerType: data.answerType,
        answerTemplateId: data.answerTemplateId,
        status: data.status,
        responseTemplateRu: data.responseTemplateRu,
        responseTemplateEn: data.responseTemplateEn,
        internalResolution: data.internalResolution,
        editors: data.editors.map(({ login }) => ({ login })),
        experts: data.experts.map(({ login }) => ({ login })),
        macros: data.macros.map(({ key, label }) => ({ id: key, name: label })),
        reviewPeriod: compileReviewPeriodDays(data),
        audiences,
        integrationWithHdportal: data.integrationWithHdportal,
        integrationWithAiAgent: data.integrationWithAiAgent,
      };
    },
  );
};
