import { type TFolderId, type TFolderWithPath } from 'entities/folder/@x/question';
import { type TTreeItemId, type TTreePathItem } from 'entities/tree/@x/question';
import { type ReviewStatus, type TISODate, type TPaginatedResponse } from 'shared/types';

export type TQuestionId = string;
export type TAnswerId = string;
export type TAnswerTemplateId = string;
export type TMacrosId = string;
export type TAudienceId = string;

export type TCreateQuestionPayload = {
  nameRu: string;
  folderParentId: TFolderId;
};

export enum AnswerType {
  /** Шаблон ответа */
  QuickAnswer = 'QUICK_ANSWER',
  /** Не применим для аудитории */
  NotApplicable = 'NOT_APPLICABLE',
}

export enum AudienceType {
  /** все страны */
  ALL_COUNTRIES = 'ALL_COUNTRIES',
  /** все подразделения */
  ALL_SUBDIVISIONS = 'ALL_SUBDIVISIONS',
  /** страна */
  COUNTRY = 'COUNTRY',
  /** юр-лицо */
  LEGAL_ENTITY = 'LEGAL_ENTITY',
  /** подразделение */
  SUBDIVISIONS = 'SUBDIVISIONS',
}

export type TAudience = {
  id: TAudienceId;
  name: string;
  type: AudienceType;
  parentId: TAudienceId | null;
};

export type TMacros = {
  id: TMacrosId;
  name: string;
};

export type TGetMacrosResponse = TPaginatedResponse<TMacros>;

export type TAnswerTemplateFieldConfig = {
  visible: boolean;
  required: boolean;
  disabled?: boolean;
};

export type TAnswerTemplate = {
  id: TAnswerTemplateId;
  slug: string;
  name: string;
  requiredFields: Partial<Record<keyof TCreateAnswerPayload, TAnswerTemplateFieldConfig>>;
  defaultValues: Partial<Omit<TAnswer, 'id' | 'answerType' | 'answerTemplateId'>>;
};

export type TGetAnswerTemplatesResponse = {
  items: TAnswerTemplate[];
};

export type TStaffUser = {
  login: string;
};

export type TAnswer = {
  id: TAnswerId;
  answerType?: AnswerType;
  answerTemplateId?: TAnswerTemplateId | null;
  responseTemplateRu: string | null;
  responseTemplateEn: string | null;
  internalResolution: string | null;
  status: ReviewStatus;
  /**
   *Дата пересмотра, в днях
   *  1 = 1 день
   *  7 = 1 неделя
   *  30 = 1 месяц
   *  360 = 1 год
   */
  reviewPeriod: number;
  reviewDate: TISODate;
  experts: TStaffUser[];
  editors: TStaffUser[];
  macros: TMacros[];
  audiences: TAudience[];
  integrationWithHdportal: boolean;
  integrationWithAiAgent: boolean;
};

export type TCreateAnswerPayload = {
  answerType: AnswerType;
  answerTemplateId: TAnswerTemplateId | null;
  responseTemplateRu: string | null;
  responseTemplateEn: string | null;
  internalResolution: string | null;
  reviewPeriod: number;
  editors: TStaffUser[];
  experts: TStaffUser[];
  macros: { id: TMacrosId }[];
  audiences: { id: TAudienceId }[];
  integrationWithHdportal: boolean;
  integrationWithAiAgent: boolean;
};

export type TUpdateAnswerPayload = {
  id: TAnswerId;
  answerType?: AnswerType;
  answerTemplateId?: TAnswerTemplateId | null;
  responseTemplateRu?: string | null;
  responseTemplateEn?: string | null;
  internalResolution?: string | null;
  reviewPeriod?: number;
  reviewDate?: TISODate;
  editors?: TStaffUser[];
  experts?: TStaffUser[];
  macros?: { id: TMacrosId }[];
  audiences?: { id: TAudienceId }[];
  status?: ReviewStatus;
  integrationWithHdportal?: boolean;
  integrationWithAiAgent?: boolean;
};

export type TDeleteAnswerArgs = {
  questionId: TQuestionId;
  answerId: TAnswerId;
};

export type TQuestionFolder = {
  id: TFolderId;
  name: string;
};

export type TQuestion = {
  id: TQuestionId;
  nameRu: string;
  nameEn: string | null;
  descriptionRu: string | null;
  descriptionEn: string | null;
  internalResolution: string | null;
  pathItems: TTreePathItem[];
  answers: TAnswer[];
  parentFolders: TQuestionFolder[];
  createdAt: TISODate;
  updatedAt: TISODate;
};

export type TCreateQuestionResponse = {
  id: TQuestionId;
  parentId: TFolderId;
};

export type TGetQuestionArgs = {
  id: TQuestionId;
  parentId?: TTreeItemId;
  abortSignal?: AbortSignal;
};

export type TUpdateQuestionPayload = {
  id: TQuestionId;
  parentId?: TFolderId;
  nameRu?: string;
  nameEn?: string;
  descriptionRu?: string;
  descriptionEn?: string;
  internalResolution?: string;
};

export type TGetAudiencesArgs = {
  page?: number;
  size?: number;
  search?: string;
  types: AudienceType[];
  parentId?: TAudienceId[];
};

export type TAddFolderPayload = {
  questionId: TQuestionId;
  folderId: TFolderId;
};

export type TAddFolderResponse = {
  id: TFolderId;
  parentId: TFolderId | null;
  name: string;
};

export type TRemoveFolderPayload = {
  questionId: TQuestionId;
  folderId: TFolderId;
};

export type TGetParentFoldersMissingShortDescriptionResponse = {
  items: TFolderWithPath[];
};
