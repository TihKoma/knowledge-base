import type { Transition, Variants } from 'framer-motion';

import { type TKeys } from '../../lib';

export const LOADING_LABEL_KEYS: TKeys[] = [
  'aiSearchLoading1',
  'aiSearchLoading2',
  'aiSearchLoading3',
  'aiSearchLoading4',
  'aiSearchLoading5',
  'aiSearchLoading6',
  'aiSearchLoading7',
  'aiSearchLoading8',
  'aiSearchLoading9',
];

export const CHANGE_INTERVAL = 1000;

export const ANIMATION_TRANSITION: Transition = {
  duration: 0.25,
  ease: 'easeInOut',
};

export const ICON_ANIMATION: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export const TEXT_ANIMATION: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -15 },
};
