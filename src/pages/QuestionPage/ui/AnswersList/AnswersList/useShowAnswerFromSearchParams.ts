import { useEffect } from 'react';

import { useQuestionStore } from 'entities/question';
import { answerSearchParams, showAnswerDrawer } from 'features/Answer';

export const useShowAnswerFromSearchParams = () => {
  const answers = useQuestionStore((s) => s.data?.answers ?? null);

  useEffect(() => {
    if (answers === null) {
      return;
    }

    const answerId = answerSearchParams.data.answer;
    const answer = answers?.find(({ id }) => answerId && id === answerId);

    if (answer) {
      showAnswerDrawer(answer.id);
    } else {
      answerSearchParams.data.answer = undefined;
    }
  }, [answers]);
};
