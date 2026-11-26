import { type ReactNode } from 'react';

import { normalizeSearchText } from '../../../lib/normalizeSearchText';

export const highlightMatchedWords = (text: string, matchedWordIndices: number[]): ReactNode => {
  const normalized = normalizeSearchText(text);

  if (matchedWordIndices.length === 0) {
    return normalized;
  }

  const words = normalized.split(/\s+/);
  const matchedSet = new Set(matchedWordIndices);

  const segments: ReactNode[] = [];
  let currentGroup: string[] = [];
  let currentIsBold = matchedSet.has(0);

  for (const [i, word] of words.entries()) {
    const isBold = matchedSet.has(i);

    if (isBold !== currentIsBold) {
      if (currentGroup.length > 0) {
        const groupText = currentGroup.join(' ');

        if (currentIsBold) {
          segments.push(<strong key={segments.length}>{groupText}</strong>);
        } else {
          segments.push(groupText);
        }

        segments.push(' ');
      }

      currentGroup = [];
      currentIsBold = isBold;
    }

    currentGroup.push(word);
  }

  if (currentGroup.length > 0) {
    const groupText = currentGroup.join(' ');

    if (currentIsBold) {
      segments.push(<strong key={segments.length}>{groupText}</strong>);
    } else {
      segments.push(groupText);
    }
  }

  return segments;
};
