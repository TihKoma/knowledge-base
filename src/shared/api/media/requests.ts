import { $api } from '../../lib/axios';

import { type TUploadMediaParams, type TUploadMediaResponse } from './types';

export const upload = async ({ file, entityType, entityId }: TUploadMediaParams): Promise<TUploadMediaResponse> => {
  const formData = new FormData();

  formData.append('file', file);
  formData.append('entity_type', entityType);
  formData.append('file_type', 'YFM_MEDIA');
  formData.append('entity_id', entityId);

  const { data } = await $api.post<TUploadMediaResponse>('/v1/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return data;
};
