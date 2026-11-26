import { questionModel } from 'entities/question';
import { type TAnswerId, type TMacrosId } from 'entities/question/api';
import { ReachGoal, metrika } from 'shared/lib/metrika';

type TLogCopyMacrosParams = {
  answer: TAnswerId;
  macros: TMacrosId;
};

export const logCopyMacros = ({ answer, macros }: TLogCopyMacrosParams) => {
  const question = questionModel.getQuestionId() ?? undefined;
  const folder = questionModel.getParentFolderId() ?? undefined;

  metrika.logReachGoal(ReachGoal.COPY_MACROS, { answer, folder, macros, question });
};
