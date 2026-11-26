import { useMemo } from 'react';

import { type TTreeItemId } from 'entities/tree';
import { FeatureFlag, useFeatureFlag } from 'entities/user';

import { type MediaEntityType } from '../../api';

import { type TYfmEditorUploadConfig } from './YfmEditor';

export const useYfmUploadConfig = (
  entityType: MediaEntityType,
  entityId?: TTreeItemId,
): TYfmEditorUploadConfig | null => {
  const isS3Enabled = useFeatureFlag(FeatureFlag.YFM_USE_S3_STORAGE);

  return useMemo(() => {
    if (isS3Enabled && entityId) {
      return { entityType, entityId };
    }

    return null;
  }, [isS3Enabled, entityType, entityId]);
};
