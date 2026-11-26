import { type AxiosError } from 'axios';

import { type TAnswerTemplate, type TAudience, type TQuestion, type TQuestionId } from '../api';

export type TQuestionState = {
  data: TQuestion | null;
  isLoading: boolean;
  isEditMode: boolean;
  error: AxiosError | null;
  failedId: TQuestionId | null;
  allCountriesAudience: TAudience | null;
  allSubdivisionsAudience: TAudience | null;
  answerTemplates: TAnswerTemplate[];
  isAnswerTemplatesLoading: boolean;
  answerTemplatesError: AxiosError | null;
};
