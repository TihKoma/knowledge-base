import { TreeNodeType, treeApi } from 'entities/tree';

import { type TDataProvider } from '../types';

export const folders: TDataProvider = {
  fetchOptions: async (search) => {
    const { items } = await treeApi.getTreeNodes({
      name: search,
      type: TreeNodeType.FOLDER,
      pageSize: 20,
      allRecords: true,
    });

    return items.map(({ id, nameRu }) => ({ key: id, label: nameRu }));
  },
};

export const questions: TDataProvider = {
  fetchOptions: async (search) => {
    const { items } = await treeApi.getTreeNodes({
      name: search,
      type: TreeNodeType.QUESTION,
      pageSize: 20,
      allRecords: true,
    });

    return items.map(({ id, nameRu }) => ({ key: id, label: nameRu }));
  },
};
