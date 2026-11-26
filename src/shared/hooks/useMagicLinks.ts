import { type IMagicLinksParams, MagicLinks } from '@yandex-data-ui/magiclinks';
import { type IElem, type IHref } from '@yandex-data-ui/magiclinks/src/lib/types/dom';
import { type RefObject, useEffect, useRef } from 'react';

import { getLanguage } from 'shared/lib/i18n';

export type UseMagicLinksProps = {
  ref: RefObject<HTMLElement | null>;
  options?: IMagicLinksParams;
  filter?: (href: IHref, url: string, contextElement: IElem) => boolean;
};

const DEFAULT_OPTIONS: IMagicLinksParams = {
  disablePreview: false,
  retryTimeout: 3000,
  maxRequestCount: 3,
  requestDelay: 1000,
};

export const useMagicLinks = ({ ref, options = {}, filter = () => true }: UseMagicLinksProps) => {
  const lang = getLanguage();

  const refOnMagicLinks = useRef(new MagicLinks({ lang, ...DEFAULT_OPTIONS, ...options }));

  useEffect(() => {
    const currentElement = ref.current;
    const magicLinks = refOnMagicLinks.current;

    if (currentElement) {
      magicLinks.addConsumption(currentElement, {
        filter,
      });
    }

    return () => {
      if (currentElement) magicLinks.delConsumption(currentElement);
    };
    // filter не должен попасть в зависимости хука
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
};
