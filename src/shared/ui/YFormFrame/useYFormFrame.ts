import { useThemeType } from '@gravity-ui/uikit';
import { useEffect, useMemo, useState } from 'react';

import { getLanguage } from 'shared/lib/i18n';
import { rum } from 'shared/lib/rum';

const MAX_LOADING_TIME = 10_000;

type TUseYFormFrameProps = {
  url: string;
  preFilledFields?: Record<string, string | number | boolean>;
};

export const useYFormFrame = (props: TUseYFormFrameProps) => {
  const { url, preFilledFields } = props;
  const [isLoading, setIsLoading] = useState(true);
  const [isSent, setIsSent] = useState(false);
  const [isError, setIsError] = useState(false);
  const theme = useThemeType();
  const [height, setHeight] = useState(0);

  const src = useMemo(() => {
    try {
      const src = new URL(url ?? '');

      src.searchParams.set('iframe', '1');
      src.searchParams.set('lang', getLanguage());
      src.searchParams.set('theme', theme);

      if (preFilledFields) {
        Object.entries(preFilledFields).forEach(([key, value]) => {
          src.searchParams.set(key, String(value));
        });
      }

      return src.toString();
    } catch (error) {
      rum.logError({
        error,
        block: 'shared.ui.YFormFrame.useYFormFrame',
      });

      return '';
    }
  }, [theme, url, preFilledFields]);

  useEffect(() => {
    setIsLoading(true);
    setHeight(0);
    const errorTimer = window.setTimeout(() => {
      setIsError(true);
    }, MAX_LOADING_TIME);

    function onMessage(event: MessageEvent) {
      const { data } = event;

      if (typeof data === 'string' && data !== 'loading' && data !== 'ping') {
        const parsedData = JSON.parse(data);
        const height = parsedData['iframe-height'];

        if (height > 0) {
          setHeight(height);
          setIsLoading(false);
          setIsError(false);
          window.clearTimeout(errorTimer);
        }

        if (parsedData['message'] === 'sent') {
          setIsSent(true);
        }
      }
    }

    // eslint-disable-next-line sonarjs/post-message
    window.addEventListener('message', onMessage);

    return () => {
      window.removeEventListener('message', onMessage);
      window.clearTimeout(errorTimer);
    };
  }, [src]);

  return {
    src,
    height,
    isLoading,
    isSent,
    isError,
  };
};
