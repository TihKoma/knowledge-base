import {
  type AnswerType,
  type TAnswer,
  type TAnswerId,
  type TAnswerTemplateId,
  type TAudience,
} from 'entities/question';
import type { ReviewStatus } from 'shared/types';
import { type TLegalEntitySuggestValue, type TStaffUserSuggestValue, type TSuggestBaseValue } from 'shared/ui/Suggest';

export enum ReviewPeriodType {
  Day = 'DAY',
  Month = 'MONTH',
  Year = 'YEAR',
}

export type TAnswerFormState = {
  id: TAnswerId | null;
  answerType: AnswerType;
  answerTemplateId: TAnswerTemplateId | null;
  responseTemplateRu: string;
  responseTemplateEn: string;
  internalResolution: string;
  status: ReviewStatus;
  reviewPeriod: number;
  reviewPeriodType: ReviewPeriodType;
  editors: TStaffUserSuggestValue[];
  experts: TStaffUserSuggestValue[];
  macros: TSuggestBaseValue[];
  legalEntity: TLegalEntitySuggestValue[];
  subdivision: TSuggestBaseValue[];
  integrationWithHdportal: boolean;
  integrationWithAiAgent: boolean;
};

export type TAnswerFormPayload = Omit<
  TAnswer,
  'id' | 'reviewDate' | 'audiences' | 'answerType' | 'answerTemplateId'
> & {
  id: TAnswerId | null;
  answerType: AnswerType;
  answerTemplateId: TAnswerTemplateId | null;
  audiences: Pick<TAudience, 'id'>[];
};
