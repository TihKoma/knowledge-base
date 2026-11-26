import { type TAnswer } from '../api';

export const getAnswerTitle = (answer: TAnswer): string => {
  return answer.audiences.map(({ name }) => name).join(', ');
};
