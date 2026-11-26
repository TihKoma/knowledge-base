import { createGetUrl } from '@yandex-infradev/shared/api';
import { decode, encode } from 'he';
import linkifyHtml from 'linkify-html';

import { $api } from '../../lib/axios';

import { type TRunTranslateArgs, type TRunTranslateResponse } from './types';

const getUrl = createGetUrl('v1/translate');

export const html = async ({ text, direction }: TRunTranslateArgs) => {
  const { data } = await $api.post<TRunTranslateResponse>(getUrl(), {
    text,
    lang: direction,
    format: 'html',
    options: 0,
  });

  return data.text.join('');
};

export const text = async ({ text, direction }: TRunTranslateArgs) => {
  const { data } = await $api.post<TRunTranslateResponse>(getUrl(), {
    text: linkifyHtml(encode(text), {
      render: ({ content }) => `<pre translate="no">${content}</pre>`,
      validate: {
        url: (value) => /^https?:\/\//.test(value),
      },
    }),
    lang: direction,
    format: 'html',
    options: 0,
  });

  return decode(data.text.join('').replaceAll('<pre translate="no">', '').replaceAll('</pre>', ''));
};
