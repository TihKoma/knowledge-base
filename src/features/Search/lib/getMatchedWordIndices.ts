import { normalizeSearchText } from './normalizeSearchText';

export const getMatchedWordIndices = (text: string | null, matchedWords?: string[]) => {
  if (!text || !matchedWords?.length) {
    return [];
  }

  const matchedSet = new Set(matchedWords);

  return normalizeSearchText(text)
    .split(/\s+/)
    .reduce<number[]>((indices, word, index) => {
      if (matchedSet.has(word)) {
        indices.push(index);
      }

      return indices;
    }, []);
};
