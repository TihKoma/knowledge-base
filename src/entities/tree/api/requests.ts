import qs from 'query-string';

import { $api } from 'shared/lib/axios';

import { type TGetTreeNodesArgs, type TGetTreeNodesResponse } from './types';

export const getTreeNodes = async ({
  parentId,
  type,
  name,
  page,
  pageSize,
  allRecords,
  signal,
}: TGetTreeNodesArgs): Promise<TGetTreeNodesResponse> => {
  const { data } = await $api.get<TGetTreeNodesResponse>(
    qs.stringifyUrl(
      {
        url: '/v1/trees/',
        query: { parent_id: parentId, type, name, output_all_records: allRecords, page, size: pageSize },
      },
      { skipNull: true, skipEmptyString: true },
    ),
    { signal },
  );

  const uniqueIds = new Set<string>();

  return {
    items: data.items.filter(({ id }) => {
      if (uniqueIds.has(id)) {
        return false;
      }

      uniqueIds.add(id);

      return true;
    }),
  };
};
