import { useMemo } from 'react';

import { type TTreeKey, type TTreeNode, useTreeStore } from 'entities/tree';
import { type TUINormalizedItem } from 'entities/tree/model';

export type TTreeItem = {
  ui: TUINormalizedItem;
  data: TTreeNode;
  level: number;
  isExpanded: boolean;
  isLoaded: boolean;
  isLoading: boolean;
  isSelected: boolean;
};

export const useTreeItems = () => {
  const { root, ui, data, expandedKeys, loadedKeys, selectedKey } = useTreeStore();

  return useMemo(() => {
    const result: TTreeItem[] = [];

    const processTreeItem = (key: TTreeKey, level = 0) => {
      const uiData = ui[key];

      if (!uiData) {
        return;
      }

      const item = data[uiData.dataId];

      if (!item) {
        return;
      }

      result.push({
        ui: uiData,
        data: item,
        level,
        isExpanded: expandedKeys.has(key),
        isLoaded: loadedKeys.has(key),
        isSelected: selectedKey === key,
        isLoading: uiData.isLoading && !item.isEmpty,
      });

      if (expandedKeys.has(key)) {
        uiData.children?.forEach((element) => processTreeItem(element, level + 1));
      }
    };

    root.forEach((element) => processTreeItem(element));

    return result;
  }, [root, ui, data, expandedKeys, loadedKeys, selectedKey]);
};
