import { ReviewStatus } from 'shared/types';

export const ru = {
  [ReviewStatus.ACTUAL]: 'Актуально',
  [ReviewStatus.NEED_REVIEW]: 'Требует пересмотра',
  [ReviewStatus.NOT_RELEVANT]: 'Устарело',
  [ReviewStatus.DRAFT]: 'Черновик',
} as const;
