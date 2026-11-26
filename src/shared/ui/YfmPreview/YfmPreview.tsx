import { YfmStaticView } from '@gravity-ui/markdown-editor';
import { clsx } from 'clsx';
import { type FC, useRef } from 'react';

import { useMagicLinks } from 'shared/hooks/useMagicLinks';

import { useContentTransformer } from './useContentTransformer';

import '@diplodoc/transform/dist/css/yfm.min.css';
import '@gravity-ui/markdown-editor/styles/markdown.css';
import s from './YfmPreview.module.scss';

export type TYFMPreviewProps = {
  className?: string;
  content: string;
};

export const YfmPreview: FC<TYFMPreviewProps> = ({ className, content }) => {
  const ref = useRef<HTMLDivElement>(null);
  const html = useContentTransformer(content);

  useMagicLinks({
    ref,
    filter: (linkElement, url) => {
      return linkElement.classList.contains('yfm__magiclink') || linkElement.textContent === url;
    },
  });

  return <YfmStaticView className={clsx('yfm', s.preview, className)} html={html} ref={ref} />;
};
