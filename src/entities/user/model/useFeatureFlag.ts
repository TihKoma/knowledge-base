import { type FeatureFlag } from '../api';

import { useUserStore } from './useUserStore';

export const isFeatureFlagEnabled = (flagName: FeatureFlag): boolean => {
  const featureFlags = useUserStore.getState().data?.featureFlags;

  return featureFlags?.[flagName] ?? false;
};

export const useFeatureFlag = (flagName: FeatureFlag): boolean => {
  return useUserStore((state) => state.data?.featureFlags[flagName] ?? false);
};
