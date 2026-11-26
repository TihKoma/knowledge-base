import yfmTransform from '@diplodoc/transform';
import type { MarkdownIt, OptionsType } from '@diplodoc/transform/lib/typings';
import { useMemo } from 'react';

import { DEFAULT_TRANSFORM_OPTIONS } from './constants';

export type TransformOptions = {
  content: string;
  transformOptions?: OptionsType;
};

const disableHighlightPlugin = (md: MarkdownIt) => {
  const safeHighlight = (str: string) => str;

  if (md.set) {
    md.set({ highlight: safeHighlight });
  } else {
    md.options.highlight = safeHighlight;
  }

  const originalFence = md.renderer.rules.fence;

  if (originalFence) {
    md.renderer.rules.fence = (tokens, idx: number, options, env, self) => {
      const safeOptions = { ...options, highlight: safeHighlight };

      return originalFence(tokens, idx, safeOptions, env, self);
    };
  }
};

export const transform = ({ content, transformOptions = {} }: TransformOptions) => {
  const plugins = [
    ...(DEFAULT_TRANSFORM_OPTIONS.plugins || []),
    ...(transformOptions.plugins || []),
    disableHighlightPlugin,
  ];

  const yfmOptions = {
    ...DEFAULT_TRANSFORM_OPTIONS,
    ...transformOptions,
    plugins,
  };

  const { result } = yfmTransform(content, yfmOptions);

  return result.html;
};

export const transformToHtml = (value: string | null | undefined): string | undefined =>
  typeof value === 'string' ? transform({ content: value }) : undefined;

export const useContentTransformer = (content: string) => {
  return useMemo(() => transform({ content }), [content]);
};
