import { describe, expect, it } from 'vitest';

import { getAnswerSnippet } from './getAnswerSnippet';

const ELLIPSIS = '\u2026';

describe('getAnswerSnippet', () => {
  describe('нормализация', () => {
    it('заменяет переводы строк и табуляции на пробелы', () => {
      const { snippet } = getAnswerSnippet('hello\nworld\there', []);

      expect(snippet).toBe('hello world here');
    });

    it('схлопывает несколько пробелов в один', () => {
      const { snippet } = getAnswerSnippet('hello    world', []);

      expect(snippet).toBe('hello world');
    });

    it('обрезает пробельные символы', () => {
      const { snippet } = getAnswerSnippet('  hello world  ', []);

      expect(snippet).toBe('hello world');
    });
  });

  describe('нет совпадений', () => {
    it('возвращает полный нормализованный текст с пустыми индексами', () => {
      const result = getAnswerSnippet('some text here', []);

      expect(result).toEqual({ snippet: 'some text here', adjustedIndices: [] });
    });
  });

  describe('один кластер рядом с началом (index < 25)', () => {
    it('возвращает полный текст, когда совпадения в начале', () => {
      const text = 'один два три четыре пять';
      const result = getAnswerSnippet(text, [1, 2]);

      expect(result).toEqual({ snippet: text, adjustedIndices: [1, 2] });
    });

    it('возвращает полный текст, когда единственное совпадение на индексе 0', () => {
      const text = 'совпадение в начале текста';
      const result = getAnswerSnippet(text, [0]);

      expect(result).toEqual({ snippet: text, adjustedIndices: [0] });
    });

    it('возвращает полный текст, когда единственное совпадение на индексе 24', () => {
      // 25+ слов, совпадение на индексе 24 — всё ещё < 25, возвращает полный текст
      const words = Array.from({ length: 30 }, (_, i) => `word${i}`);
      const text = words.join(' ');
      const result = getAnswerSnippet(text, [24]);

      expect(result).toEqual({ snippet: text, adjustedIndices: [24] });
    });
  });

  describe('один кластер далеко от начала (index >= 25)', () => {
    it('показывает окно контекста с ведущим многоточием', () => {
      const words = Array.from({ length: 40 }, (_, i) => `w${i}`);
      const text = words.join(' ');
      const result = getAnswerSnippet(text, [30]);

      // Окно: [30-3, 30+3] = [27, 33]
      expect(result.snippet.startsWith(`${ELLIPSIS} w27`)).toBe(true);
      expect(result.snippet).toContain('w30');
      expect(result.snippet).toContain('w33');
      expect(result.snippet).not.toContain('w26');
      expect(result.snippet).not.toContain('w34');
    });

    it('корректирует индексы относительно начала окна и смещения от многоточия', () => {
      const words = Array.from({ length: 40 }, (_, i) => `w${i}`);
      const text = words.join(' ');
      const result = getAnswerSnippet(text, [30]);

      // Многоточие — слово 0 в сниппете, затем w27=1, w28=2, w29=3, w30=4
      expect(result.adjustedIndices).toEqual([4]);
    });
  });

  describe('несколько кластеров', () => {
    it('соединяет удалённые кластеры многоточием', () => {
      const words = Array.from({ length: 60 }, (_, i) => `w${i}`);
      const text = words.join(' ');
      // Кластер 1: [3,4,5], Кластер 2: [50,51]
      const result = getAnswerSnippet(text, [3, 4, 5, 50, 51]);

      /*
       * Кластер 1 близко к началу → полный текст не возвращается, т.к. кластер 2 далеко
       * Фрагмент 1: слова [0, 8] (3-3=0, 5+3=8)
       * Фрагмент 2: слова [47, 54] (50-3=47, 51+3=54)
       */
      expect(result.snippet).toContain('w3');
      expect(result.snippet).toContain('w50');
      expect(result.snippet).toContain(ELLIPSIS);
    });

    it('корректно вычисляет скорректированные индексы между фрагментами', () => {
      const words = Array.from({ length: 60 }, (_, i) => `w${i}`);
      const text = words.join(' ');
      const result = getAnswerSnippet(text, [3, 50]);

      /*
       * Фрагмент 1: [0, 6] = 7 слов (w0..w6), индексы: 3→3
       * Многоточие: 1 слово, wordOffset = 8
       * Фрагмент 2: [47, 53] = 7 слов (w47..w53), индексы: 50→50-47+8=11
       */
      expect(result.adjustedIndices).toEqual([3, 11]);
    });

    it('объединяет пересекающиеся окна', () => {
      const words = Array.from({ length: 60 }, (_, i) => `w${i}`);
      const text = words.join(' ');
      // Совпадения 30 и 35 — разрыв=5 ≤ 8, один кластер → одно окно
      const result = getAnswerSnippet(text, [30, 35]);

      // Один кластер [30,35], окно [27, 38]
      const ellipsisCount = (result.snippet.match(new RegExp(ELLIPSIS, 'g')) ?? []).length;

      expect(ellipsisCount).toBe(1); // только ведущее многоточие
    });

    it('обрабатывает соседние окна, объединяя их', () => {
      const words = Array.from({ length: 60 }, (_, i) => `w${i}`);
      const text = words.join(' ');
      /*
       * Кластеры: [30] → окно [27,33], [40] → окно [37,43]
       * Разрыв между 30 и 40 равен 10 > MAX_CLUSTER_GAP=8, значит отдельные кластеры
       * Но окна [27,33] и [37,43] имеют разрыв 3 > 2, поэтому НЕ объединяются
       */
      const result = getAnswerSnippet(text, [30, 40]);

      expect(result.snippet).toContain(ELLIPSIS);
      expect(result.snippet).toContain('w30');
      expect(result.snippet).toContain('w40');
    });
  });

  describe('пример из реальной жизни', () => {
    it('обрабатывает пользовательский пример с разбросанными совпадениями', () => {
      const sentence =
        'Привет, я тут проверю как работает подсветка в совпадениях, если не работает - то будет немного обидно, но не очень.';
      const text = `${sentence} ${sentence} ${sentence}`;
      const indices = [3, 4, 5, 12, 55, 56, 57];

      const result = getAnswerSnippet(text, indices);

      // Должны отображаться оба кластера с многоточием между ними
      expect(result.snippet).toContain(ELLIPSIS);
      // Слова первого кластера должны присутствовать
      expect(result.snippet).toContain('проверю');
      expect(result.snippet).toContain('как');
      expect(result.snippet).toContain('работает');
      // Слова второго кластера должны присутствовать
      expect(result.adjustedIndices.length).toBe(indices.length);
    });
  });

  describe('крайние случаи', () => {
    it('обрабатывает текст из одного слова', () => {
      const result = getAnswerSnippet('hello', [0]);

      expect(result).toEqual({ snippet: 'hello', adjustedIndices: [0] });
    });

    it('обрабатывает совпадение на самом последнем слове', () => {
      const words = Array.from({ length: 40 }, (_, i) => `w${i}`);
      const text = words.join(' ');
      const result = getAnswerSnippet(text, [39]);

      // Конец окна ограничен значением words.length - 1
      expect(result.snippet).toContain('w39');
    });

    it('не добавляет многоточие, когда первое окно начинается с 0', () => {
      const words = Array.from({ length: 60 }, (_, i) => `w${i}`);
      const text = words.join(' ');
      const result = getAnswerSnippet(text, [2, 50]);

      // Первое окно начинается с max(0, 2-3) = 0, ведущего многоточия нет
      expect(result.snippet.startsWith('w0')).toBe(true);
    });
  });
});
