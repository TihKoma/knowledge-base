import { type ReactNode, useMemo } from 'react';

import { type TSearchItemV2 } from '../../../model';

import { getAnswerSnippet } from './getAnswerSnippet';
import { highlightMatchedWords } from './highlightMatchedWords';

export const usePreviewContent = ({ answer, internalResolution, matchedIn }: TSearchItemV2): ReactNode => {
  return useMemo(() => {
    const answerMatches = matchedIn.answer ?? [];
    const resolutionMatches = matchedIn.internalResolution ?? [];
    const hasAnswerMatch = answerMatches.length > 0;
    const hasResolutionMatch = resolutionMatches.length > 0;

    if (hasAnswerMatch && answer) {
      const { snippet, adjustedIndices } = getAnswerSnippet(answer, answerMatches);

      return highlightMatchedWords(snippet, adjustedIndices);
    }

    if (hasResolutionMatch && internalResolution) {
      const { snippet, adjustedIndices } = getAnswerSnippet(internalResolution, resolutionMatches);

      return highlightMatchedWords(snippet, adjustedIndices);
    }

    if (answer) {
      const { snippet } = getAnswerSnippet(answer, []);

      return highlightMatchedWords(snippet, []);
    }

    if (internalResolution) {
      const { snippet } = getAnswerSnippet(internalResolution, []);

      return highlightMatchedWords(snippet, []);
    }

    return null;
  }, [answer, internalResolution, matchedIn.answer, matchedIn.internalResolution]);
};
