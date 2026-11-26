import { type TAnswerId, questionModel } from 'entities/question';
import { ReachGoal, metrika } from 'shared/lib/metrika';

export const logCopyAnswer = (answerId?: TAnswerId | null) => {
  const question = questionModel.getQuestionId() ?? undefined;
  const folder = questionModel.getParentFolderId() ?? undefined;
  const answer = answerId ?? undefined;

  if (answer) {
    metrika.logReachGoal(ReachGoal.COPY_ANSWER, { answer, question, folder });
  }
};
