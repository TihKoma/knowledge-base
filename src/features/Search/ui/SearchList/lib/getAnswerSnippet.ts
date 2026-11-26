import { normalizeSearchText } from '../../../lib/normalizeSearchText';

const CONTEXT_WORDS = 3;
const MAX_CLUSTER_GAP = 8;
/**
 * Логика: если найден только один кластер совпадений, и первое совпавшее слово
 * находится ближе к началу текста, чем EARLY_MATCH_THRESHOLD слов — возвращается
 * весь текстцеликом без обрезки.
 */
const EARLY_MATCH_THRESHOLD = 25;
const ELLIPSIS = '\u2026';

type TAnswerSnippet = {
  snippet: string;
  adjustedIndices: number[];
};

/*
 * Строит сниппет ответа вокруг найденных слов: кластеризует совпадения,
 * берёт по CONTEXT_WORDS слов контекста вокруг каждого кластера,
 * склеивает фрагменты через многоточие и пересчитывает индексы совпадений.
 */
export const getAnswerSnippet = (text: string, matchedWordIndices: number[]): TAnswerSnippet => {
  const normalized = normalizeSearchText(text);
  const words = normalized.split(/\s+/);

  if (matchedWordIndices.length === 0) {
    return { snippet: normalized, adjustedIndices: [] };
  }

  const clusters = clusterIndices(matchedWordIndices);

  const firstIdx = clusters[0]?.[0];

  if (clusters.length === 1 && firstIdx !== undefined && firstIdx < EARLY_MATCH_THRESHOLD) {
    return { snippet: normalized, adjustedIndices: matchedWordIndices };
  }

  const windows = clusters.map((cluster) => ({
    start: Math.max(0, (cluster[0] ?? 0) - CONTEXT_WORDS),
    end: Math.min(words.length - 1, (cluster.at(-1) ?? 0) + CONTEXT_WORDS),
  }));

  const merged = mergeWindows(windows);

  const parts: string[] = [];
  const adjustedIndices: number[] = [];
  let wordOffset = 0;

  for (const [i, window] of merged.entries()) {
    const needsEllipsis = i !== 0 || window.start > 0;

    if (needsEllipsis) {
      parts.push(ELLIPSIS);
      wordOffset += 1;
    }

    const windowWords = words.slice(window.start, window.end + 1);

    parts.push(windowWords.join(' '));

    for (const idx of matchedWordIndices) {
      if (idx >= window.start && idx <= window.end) {
        adjustedIndices.push(idx - window.start + wordOffset);
      }
    }

    wordOffset += windowWords.length;
  }

  return { snippet: parts.join(' '), adjustedIndices };
};

const clusterIndices = (indices: number[]): number[][] => {
  const clusters: number[][] = [];
  let current: number[] = [];

  for (const idx of indices) {
    const prev = current.at(-1);

    if (prev !== undefined && idx - prev > MAX_CLUSTER_GAP) {
      clusters.push(current);
      current = [];
    }

    current.push(idx);
  }

  if (current.length > 0) {
    clusters.push(current);
  }

  return clusters;
};

const mergeWindows = (windows: { start: number; end: number }[]) => {
  const first = windows[0];

  if (!first) return [];

  const merged = [{ ...first }];

  for (const window of windows.slice(1)) {
    const prev = merged.at(-1);

    if (prev && window.start <= prev.end + 2) {
      prev.end = Math.max(prev.end, window.end);
    } else {
      merged.push({ ...window });
    }
  }

  return merged;
};
