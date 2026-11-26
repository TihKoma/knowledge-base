import {
  AnswerType,
  AudienceType,
  type TAnswer,
  type TAudience,
  type TMacros,
  type TStaffUser,
} from 'entities/question';
import { DAYS_IN_MONTH, DAYS_IN_YEAR } from 'shared/constants/reviewPeriod';
import { ReviewStatus } from 'shared/types';
import {
  type TLegalEntitySuggestValue,
  type TStaffUserSuggestValue,
  type TSuggestBaseValue,
  suggestDataProviders,
} from 'shared/ui/Suggest';

import { ReviewPeriodType, type TAnswerFormState } from './types';

export const mapAudiencesToLegalEntity = (audiences: TAudience[]): TLegalEntitySuggestValue[] =>
  audiences
    .filter(({ type }) => type === AudienceType.LEGAL_ENTITY || type === AudienceType.COUNTRY)
    .map(suggestDataProviders.getLegalEntitySuggestValue);

export const mapAudiencesToSubdivision = (audiences: TAudience[]): TSuggestBaseValue[] =>
  audiences.filter(({ type }) => type === AudienceType.SUBDIVISIONS).map(({ id, name }) => ({ key: id, label: name }));

export const mapStaffUsersToFormField = (users: TStaffUser[]): TStaffUserSuggestValue[] =>
  users.map(({ login }) => ({ key: login, label: '', fullName: '', login }));

export const mapMacrosToFormField = (macros: TMacros[]): TSuggestBaseValue[] =>
  macros.map(({ id, name }) => ({ key: id, label: name }));

type TReviewPeriodArgs = {
  reviewPeriod: number;
  reviewPeriodType: ReviewPeriodType;
};

export const parseReviewPeriod = (days: number): TReviewPeriodArgs => {
  if (days % DAYS_IN_YEAR === 0) {
    return {
      reviewPeriod: days / DAYS_IN_YEAR,
      reviewPeriodType: ReviewPeriodType.Year,
    };
  }

  if (days % DAYS_IN_MONTH === 0) {
    return {
      reviewPeriod: days / DAYS_IN_MONTH,
      reviewPeriodType: ReviewPeriodType.Month,
    };
  }

  return {
    reviewPeriod: days,
    reviewPeriodType: ReviewPeriodType.Day,
  };
};

export const compileReviewPeriodDays = (input: TReviewPeriodArgs): number => {
  const { reviewPeriod, reviewPeriodType } = input;

  switch (reviewPeriodType) {
    case ReviewPeriodType.Year: {
      return reviewPeriod * DAYS_IN_YEAR;
    }

    case ReviewPeriodType.Month: {
      return reviewPeriod * DAYS_IN_MONTH;
    }

    case ReviewPeriodType.Day: {
      return reviewPeriod;
    }
  }
};

export const FORM_STATE_DEFAULTS: TAnswerFormState = {
  id: null,
  answerType: AnswerType.QuickAnswer,
  answerTemplateId: null,
  responseTemplateRu: '',
  responseTemplateEn: '',
  internalResolution: '',
  status: ReviewStatus.ACTUAL,
  ...parseReviewPeriod(30),
  editors: [],
  experts: [],
  macros: [],
  legalEntity: [],
  subdivision: [],
  integrationWithHdportal: false,
  integrationWithAiAgent: false,
};

export const mapAnswerDataToFormState = (data: Partial<TAnswer>): Partial<TAnswerFormState> => {
  const result: Partial<TAnswerFormState> = {};

  if (data.id !== undefined) {
    result.id = data.id;
  }

  if (data.answerType !== undefined) {
    result.answerType = data.answerType;
  }

  if (data.answerTemplateId !== undefined) {
    result.answerTemplateId = data.answerTemplateId;
  }

  if (typeof data.responseTemplateRu === 'string') {
    result.responseTemplateRu = data.responseTemplateRu;
  }

  if (typeof data.responseTemplateEn === 'string') {
    result.responseTemplateEn = data.responseTemplateEn;
  }

  if (typeof data.internalResolution === 'string') {
    result.internalResolution = data.internalResolution;
  }

  if (data.status !== undefined) {
    result.status = data.status;
  }

  if (typeof data.reviewPeriod === 'number' && Number.isFinite(data.reviewPeriod)) {
    Object.assign(result, parseReviewPeriod(data.reviewPeriod));
  }

  if (typeof data.integrationWithHdportal === 'boolean') {
    result.integrationWithHdportal = data.integrationWithHdportal;
  }

  if (typeof data.integrationWithAiAgent === 'boolean') {
    result.integrationWithAiAgent = data.integrationWithAiAgent;
  }

  if (data.audiences) {
    result.legalEntity = mapAudiencesToLegalEntity(data.audiences);
    result.subdivision = mapAudiencesToSubdivision(data.audiences);
  }

  if (data.editors) {
    result.editors = mapStaffUsersToFormField(data.editors);
  }

  if (data.experts) {
    result.experts = mapStaffUsersToFormField(data.experts);
  }

  if (data.macros) {
    result.macros = mapMacrosToFormField(data.macros);
  }

  return result;
};

export const formatAnswerToFormData = (answer?: TAnswer): TAnswerFormState => ({
  ...FORM_STATE_DEFAULTS,
  ...mapAnswerDataToFormState(answer ?? {}),
});
