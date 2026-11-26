import { enableMapSet } from 'immer';
import { create } from 'zustand';
import { combine } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { type StateCreator } from 'zustand/vanilla';

import { type TAnyObject } from '../types';

type TMods = [['zustand/immer', never]];

enableMapSet();

export const createStore = <T extends TAnyObject, U extends TAnyObject>(
  initialState: T,
  additionalStateCreator: StateCreator<T, TMods, TMods, U>,
) => {
  return create(immer(combine(initialState, additionalStateCreator)));
};

export { useShallow } from 'zustand/react/shallow';
