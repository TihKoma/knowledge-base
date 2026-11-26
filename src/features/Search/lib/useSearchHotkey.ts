import { useRef } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';

import { showSearchModal } from '../ui';

export const useSearchHotkey = () => {
  const ref = useRef<Promise<unknown>>(null);

  useHotkeys(
    'control+shift+f, meta+shift+f, meta+k',
    (event) => {
      event.preventDefault();

      ref.current = showSearchModal().finally(() => {
        ref.current = null;
      });
    },
    { enabled: () => ref.current === null },
  );
};
