import { useEffect, useRef } from 'react';

export const useInputAutofocus = () => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const focusTimeout = setTimeout(() => {
      ref.current?.focus();
    }, 100);

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement === ref.current ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const isNavigationKey = ['Tab', 'Enter', 'Escape', 'Arrow'].some((key) => e.key.includes(key));

      if (!isNavigationKey && e.key.length === 1) {
        ref.current?.focus();
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);

    return () => {
      clearTimeout(focusTimeout);
      document.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [ref]);

  return ref;
};
