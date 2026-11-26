import { api } from './api';

export { useQuestionStore, questionModel } from './model';
export type {
  TAnswer,
  TAnswerId,
  TAnswerTemplate,
  TAnswerTemplateFieldConfig,
  TAnswerTemplateId,
  TAudience,
  TAudienceId,
  TCreateAnswerPayload,
  TCreateQuestionPayload,
  TMacros,
  TQuestion,
  TStaffUser,
} from './api';
export { AnswerType, AudienceType, type TQuestionId } from './api';
export { getAnswerTitle } from './lib';

export const questionApi = {
  getAnswerTemplates: api.getAnswerTemplates,
  getAudiences: api.getAudiences,
  getMacros: api.getMacros,
  getParentFoldersMissingShortDescription: api.getParentFoldersMissingShortDescription,
};
