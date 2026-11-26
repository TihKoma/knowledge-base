import { getNextIdx, getPrevIdx } from '@yandex-infradev/shared/array';
import { useEvent } from '@yandex-infradev/shared/hooks';
import { type Dispatch, type SetStateAction, useEffect, useRef } from 'react';
import { useHotkeys as useHotKey } from 'react-hotkeys-hook';
import {
  type HotkeyCallback,
  type OptionsOrDependencyArray,
} from 'react-hotkeys-hook/packages/react-hotkeys-hook/dist/types';

type IUseHotKeysArgs<T> = {
  isActive?: boolean | ((event: KeyboardEvent) => boolean);
  items: T[];
  onSelect: (value: T, event: KeyboardEvent) => void;
  activeIndex: number;
  setActiveIndex: Dispatch<SetStateAction<number>>;
};

export const useListArrowNavigation = <T>({
  isActive,
  items,
  onSelect,
  activeIndex,
  setActiveIndex,
}: IUseHotKeysArgs<T>) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const listRef = useRef<any>(null);
  const onEnter: HotkeyCallback = (event) => {
    const value = items[activeIndex];

    if (value) {
      onSelect(value, event);
    }
  };
  const getArrowHandler = (direction: 'up' | 'down') => () => {
    setActiveIndex((current) => {
      const index = direction === 'up' ? getPrevIdx(current, items.length) : getNextIdx(current, items.length);

      if (listRef.current instanceof HTMLElement) {
        listRef.current?.querySelector(`[data-idx="${index}"]`)?.scrollIntoView({ block: 'center' });
      }

      return Number.isNaN(index) ? -1 : index;
    });
  };

  const hotkeyConfig: OptionsOrDependencyArray = {
    preventDefault: true,
    enableOnFormTags: true,
    enabled: isActive,
  };

  useHotKey('enter, meta+enter, control+enter', onEnter, hotkeyConfig);
  useHotKey('up', getArrowHandler('up'), hotkeyConfig);
  useHotKey('down', getArrowHandler('down'), hotkeyConfig);

  const onMouseMove = useEvent(({ target }: MouseEvent) => {
    if (target instanceof HTMLElement) {
      const closest = target.closest('[data-idx]');

      if (closest instanceof HTMLElement) {
        const focusedIndex = Number(closest.dataset.idx);

        if (!Number.isNaN(focusedIndex) && focusedIndex !== activeIndex) {
          setActiveIndex(focusedIndex);
        }
      }
    }
  });

  useEffect(() => {
    const node = listRef.current;

    if (!(node instanceof HTMLElement)) {
      return;
    }

    node.addEventListener('mousemove', onMouseMove);

    return () => {
      node.removeEventListener('mousemove', onMouseMove);
    };
  }, [onMouseMove, setActiveIndex]);

  return {
    listRef,
  };
};
