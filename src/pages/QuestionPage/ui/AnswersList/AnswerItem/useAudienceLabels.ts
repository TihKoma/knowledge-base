import { useMemo } from 'react';

import { AudienceType, type TAnswer } from 'entities/question';

import { useTranslation } from '../../../lib';

const LEGAL_ENTITY_SET = new Set([AudienceType.ALL_COUNTRIES, AudienceType.COUNTRY, AudienceType.LEGAL_ENTITY]);
const SUBDIVISION_SET = new Set([AudienceType.ALL_SUBDIVISIONS, AudienceType.SUBDIVISIONS]);

export function useAudienceLabels(answer: TAnswer) {
  const { t } = useTranslation();

  return useMemo(() => {
    const status = answer.status;

    const legalEntityAudiences = answer.audiences.filter(({ type }) => LEGAL_ENTITY_SET.has(type));
    const subdivisionAudiences = answer.audiences.filter(({ type }) => SUBDIVISION_SET.has(type));

    const legalEntityExtraCount = legalEntityAudiences.length - 1;
    const subdivisionExtraCount = subdivisionAudiences.length - 1;

    const legalEntityNames = legalEntityAudiences.map((a) => a.name).filter(Boolean) as string[];
    const subdivisionNames = subdivisionAudiences.map((a) => a.name).filter(Boolean) as string[];

    const legalEntityLabel = legalEntityAudiences[0]?.name || t('all');
    const subdivisionLabel = subdivisionAudiences[0]?.name || t('all');

    return {
      legalEntityExtraCount,
      subdivisionExtraCount,
      legalEntityNames,
      subdivisionNames,
      legalEntityLabel,
      subdivisionLabel,
      status,
    } as const;
  }, [answer.audiences, answer.status, t]);
}
