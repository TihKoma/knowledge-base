import { ReviewStatus } from 'shared/types';

export const en = {
  [ReviewStatus.ACTUAL]: 'Actual',
  [ReviewStatus.NEED_REVIEW]: 'Need review',
  [ReviewStatus.NOT_RELEVANT]: 'Outdated',
  [ReviewStatus.DRAFT]: 'Draft',
} as const;
