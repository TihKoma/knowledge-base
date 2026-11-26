import { describe, expect, it } from 'vitest';

import { normalizeSearchText } from './normalizeSearchText';

describe('normalizeSearchText', () => {
  it('заменяет переводы строки на пробелы', () => {
    expect(normalizeSearchText('one\ntwo')).toBe('one two');
  });

  it('заменяет табуляции на пробелы', () => {
    expect(normalizeSearchText('one\ttwo')).toBe('one two');
  });

  it('схлопывает несколько пробелов в один', () => {
    expect(normalizeSearchText('one     two')).toBe('one two');
  });

  it('обрезает пробельные символы по краям', () => {
    expect(normalizeSearchText('   one two   ')).toBe('one two');
  });

  it('обрабатывает смешанные комбинации пробельных символов', () => {
    expect(normalizeSearchText('  one\n\ntwo\t three  ')).toBe('one two three');
  });

  it('возвращает пустую строку для пустого ввода', () => {
    expect(normalizeSearchText('')).toBe('');
  });

  it('возвращает пустую строку для ввода из одних пробельных символов', () => {
    expect(normalizeSearchText('   \n\t  ')).toBe('');
  });

  it('идемпотентна', () => {
    const dirty = '  one\n  two\t\tthree  ';
    const once = normalizeSearchText(dirty);

    expect(normalizeSearchText(once)).toBe(once);
  });
});
