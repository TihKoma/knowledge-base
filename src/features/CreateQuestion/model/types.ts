import { type TSuggestBaseValue } from 'shared/ui/Suggest';

export enum CreateQuestionMode {
  ADD_NEW = 'ADD_NEW',
  ATTACH_EXISTED = 'ATTACH_EXISTED',
}

export type TCreateQuestionForm = {
  mode: CreateQuestionMode;
  nameRu: string;
  questionId: TSuggestBaseValue[];
};
