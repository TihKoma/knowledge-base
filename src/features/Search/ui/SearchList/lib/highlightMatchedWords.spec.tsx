import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { getMatchedWordIndices } from '../../../lib/getMatchedWordIndices';

import { highlightMatchedWords } from './highlightMatchedWords';

const renderToHtml = (text: string, indices: number[]) => {
  const result = highlightMatchedWords(text, indices);

  // Результат рендера можно отобразить только в обёртке <span>
  return renderToStaticMarkup(<span>{result}</span>);
};

describe('highlightMatchedWords', () => {
  describe('нет совпадений', () => {
    it('возвращает обычную строку, когда индексы пустые', () => {
      const html = renderToHtml('hello world', []);

      expect(html).toBe('<span>hello world</span>');
    });

    it('возвращает обычную строку для пустого текста', () => {
      const html = renderToHtml('', []);

      expect(html).toBe('<span></span>');
    });
  });

  describe('совпадение одного слова', () => {
    it('оборачивает совпавшее слово в strong', () => {
      const html = renderToHtml('one two three', [1]);

      expect(html).toBe('<span>one <strong>two</strong> three</span>');
    });

    it('оборачивает первое слово', () => {
      const html = renderToHtml('one two three', [0]);

      expect(html).toBe('<span><strong>one</strong> two three</span>');
    });

    it('оборачивает последнее слово', () => {
      const html = renderToHtml('one two three', [2]);

      expect(html).toBe('<span>one two <strong>three</strong></span>');
    });
  });

  describe('идущие подряд совпадения', () => {
    it('группирует идущие подряд совпадения в один strong', () => {
      const html = renderToHtml('one two three four', [1, 2]);

      expect(html).toBe('<span>one <strong>two three</strong> four</span>');
    });

    it('подсвечивает все слова, когда совпадают все индексы', () => {
      const html = renderToHtml('one two three', [0, 1, 2]);

      expect(html).toBe('<span><strong>one two three</strong></span>');
    });
  });

  describe('совпадения не подряд', () => {
    it('создаёт отдельные strong-элементы для удалённых совпадений', () => {
      const html = renderToHtml('one two three four five', [0, 4]);

      expect(html).toBe('<span><strong>one</strong> two three four <strong>five</strong></span>');
    });

    it('обрабатывает чередование жирных и обычных слов', () => {
      const html = renderToHtml('a b c d e', [0, 2, 4]);

      expect(html).toBe('<span><strong>a</strong> b <strong>c</strong> d <strong>e</strong></span>');
    });
  });

  describe('текст из одного слова', () => {
    it('подсвечивает единственное слово', () => {
      const html = renderToHtml('hello', [0]);

      expect(html).toBe('<span><strong>hello</strong></span>');
    });
  });

  describe('нормализация «грязного» ввода', () => {
    it('обрезает пробельные символы по краям перед подсветкой', () => {
      const html = renderToHtml('   one two three   ', [0]);

      expect(html).toBe('<span><strong>one</strong> two three</span>');
    });

    it('схлопывает повторяющиеся пробельные символы перед индексацией', () => {
      const html = renderToHtml('one    two     three', [1]);

      expect(html).toBe('<span>one <strong>two</strong> three</span>');
    });

    it('считает переводы строки и табуляции разделителями слов', () => {
      const html = renderToHtml('one\ntwo\tthree', [1]);

      expect(html).toBe('<span>one <strong>two</strong> three</span>');
    });

    it('возвращает нормализованный текст, когда совпадений нет', () => {
      const html = renderToHtml('  one\n\ntwo  ', []);

      expect(html).toBe('<span>one two</span>');
    });

    it('остаётся консистентным с индексами от getMatchedWordIndices', () => {
      /*
       * главный инвариант контракта: индексы из getMatchedWordIndices
       * должны корректно подсвечиваться в highlightMatchedWords для того же текста.
       * бэк присылает совпавшие слова ровно в той форме, в которой они встретились в тексте
       */
      const text = '  Привет\n  мир, как  дела?  ';
      const indices = getMatchedWordIndices(text, ['мир,', 'дела?']);
      const html = renderToHtml(text, indices);

      expect(indices).toEqual([1, 3]);
      expect(html).toBe('<span>Привет <strong>мир,</strong> как <strong>дела?</strong></span>');
    });
  });
});
