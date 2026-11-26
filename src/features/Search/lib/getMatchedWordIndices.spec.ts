import { describe, expect, it } from 'vitest';

import { getMatchedWordIndices } from './getMatchedWordIndices';

describe('getMatchedWordIndices', () => {
  describe('пустые входные данные', () => {
    it('возвращает пустой массив для null-текста', () => {
      expect(getMatchedWordIndices(null, ['foo'])).toEqual([]);
    });

    it('возвращает пустой массив для пустого текста', () => {
      expect(getMatchedWordIndices('', ['foo'])).toEqual([]);
    });

    it('возвращает пустой массив, когда matchedWords равен undefined', () => {
      expect(getMatchedWordIndices('one two three')).toEqual([]);
    });

    it('возвращает пустой массив, когда matchedWords пустой', () => {
      expect(getMatchedWordIndices('one two three', [])).toEqual([]);
    });
  });

  describe('базовое сопоставление', () => {
    it('возвращает индекс одного совпавшего слова', () => {
      expect(getMatchedWordIndices('one two three', ['two'])).toEqual([1]);
    });

    it('возвращает индексы для нескольких совпавших слов', () => {
      expect(getMatchedWordIndices('one two three four', ['one', 'three'])).toEqual([0, 2]);
    });

    it('возвращает все индексы, когда одно и то же слово встречается несколько раз', () => {
      expect(getMatchedWordIndices('foo bar foo baz foo', ['foo'])).toEqual([0, 2, 4]);
    });

    it('возвращает пустой массив, когда ни одного слова из matchedWords нет в тексте', () => {
      expect(getMatchedWordIndices('one two three', ['zzz'])).toEqual([]);
    });
  });

  describe('точное совпадение формы слова', () => {
    it('матчит слово, переданное ровно в той форме, в которой оно встречается в тексте', () => {
      // бэк присылает слово ровно в той форме, в которой оно встретилось в тексте
      expect(getMatchedWordIndices('Привет, как дела?', ['как'])).toEqual([1]);
    });

    it('матчит слово вместе с прилегающей пунктуацией, если оно так передано', () => {
      expect(getMatchedWordIndices('Привет, как дела?', ['Привет,', 'дела?'])).toEqual([0, 2]);
    });

    it('матчит слово, обёрнутое пунктуацией, если оно так передано', () => {
      expect(getMatchedWordIndices('foo (bar) baz', ['(bar)'])).toEqual([1]);
    });

    it('не матчит при различающемся регистре', () => {
      // регистр учитывается; бэк должен отдать слово точно как в тексте
      expect(getMatchedWordIndices('Foo BAR baz', ['foo', 'bar'])).toEqual([]);
    });

    it('не матчит при различающейся пунктуации', () => {
      // если бэк отдаст без пунктуации, а в тексте с пунктуацией — не сматчится
      expect(getMatchedWordIndices('Привет, как дела?', ['Привет', 'дела'])).toEqual([]);
    });
  });

  describe('нормализация текста', () => {
    it('считает переводы строки разделителями слов', () => {
      expect(getMatchedWordIndices('one\ntwo\nthree', ['two'])).toEqual([1]);
    });

    it('считает табуляции разделителями слов', () => {
      expect(getMatchedWordIndices('one\ttwo\tthree', ['three'])).toEqual([2]);
    });

    it('игнорирует пробельные символы по краям', () => {
      expect(getMatchedWordIndices('   one two three   ', ['one'])).toEqual([0]);
    });

    it('схлопывает повторяющиеся пробельные символы перед индексацией', () => {
      expect(getMatchedWordIndices('one    two     three', ['three'])).toEqual([2]);
    });
  });

  describe('юникод и цифры', () => {
    it('матчит слова на кириллице', () => {
      expect(getMatchedWordIndices('один два три', ['два'])).toEqual([1]);
    });

    it('матчит слова, содержащие цифры', () => {
      expect(getMatchedWordIndices('user42 path7 v3', ['user42', 'v3'])).toEqual([0, 2]);
    });
  });
});
