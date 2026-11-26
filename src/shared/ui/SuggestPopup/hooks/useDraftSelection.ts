import { useCallback, useState } from 'react';

import { type TSuggestBaseValue } from '../types';

type TUseDraftSelectionArgs<T extends TSuggestBaseValue> = {
  committedValue: T[];
  onCommit: (value: T[]) => void;
};

type TUseDraftSelectionReturn<T extends TSuggestBaseValue> = {
  draftValue: T[];
  setDraftValue: (value: T[]) => void;
  isOpen: boolean;
  open: () => void;
  save: () => void;
  cancel: () => void;
};

export const useDraftSelection = <T extends TSuggestBaseValue>({
  committedValue,
  onCommit,
}: TUseDraftSelectionArgs<T>): TUseDraftSelectionReturn<T> => {
  const [isOpen, setIsOpen] = useState(false);
  const [draftValue, setDraftValue] = useState<T[]>([]);

  const open = useCallback(() => {
    setDraftValue(committedValue);
    setIsOpen(true);
  }, [committedValue]);

  const save = useCallback(() => {
    onCommit(draftValue);
    setIsOpen(false);
  }, [draftValue, onCommit]);

  const cancel = useCallback(() => {
    setDraftValue([]);
    setIsOpen(false);
  }, []);

  return { draftValue, setDraftValue, isOpen, open, save, cancel };
};
