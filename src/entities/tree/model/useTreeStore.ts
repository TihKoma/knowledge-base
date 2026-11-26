import { createGetAbortSignal } from '@yandex-infradev/shared/api';

import { rum } from 'shared/lib/rum';
import { createStore } from 'shared/lib/zustand';

import { type TTreeItem, type TTreeItemId, type TTreePathItem, TreeNodeType, api } from '../api';
import { getTreeKey, parseTreeKey } from '../lib';

import { type TTreeKey, type TTreeNode, type TTreeState } from './types';

const initialState: TTreeState = {
  ui: {},
  data: {},
  root: [],
  loadedKeys: new Set(),
  expandedKeys: new Set(),
  selectedKey: null,
};

const { getAbortSignal } = createGetAbortSignal();

export const useTreeStore = createStore(initialState, (setState, getState) => {
  const processTreeNodes = (nodes: TTreeItem[]) => {
    const currentState = getState();
    const { data, ui } = nodes.reduce<Pick<TTreeState, 'data' | 'ui'>>(
      (result, item) => {
        const key = getTreeKey(item);

        result.ui[key] = {
          key,
          dataId: item.id,
          children: currentState.ui[key]?.children ?? [],
          isLoading: currentState.ui[key]?.isLoading ?? false,
        };

        result.data[item.id] = {
          id: item.id,
          nameRu: item.nameRu,
          nameEn: item.nameEn,
          isEmpty: item.isEmpty,
          type: item.type,
          parentIds: [...new Set([...(result.data[item.id]?.parentIds ?? []), item.parentId])],
        };

        return result;
      },
      { data: {}, ui: {} },
    );

    setState((current) => {
      Object.assign(current.data, data);
      Object.assign(current.ui, ui);
    });
  };

  const init = async () => {
    try {
      const { items } = await api.getTreeNodes({ parentId: null });

      processTreeNodes(items);
      setState({ root: items.map((item) => getTreeKey(item)) });
    } catch (error) {
      rum.logError({ error, block: 'entities.tree.model.useTreeStore.init' });
      throw error;
    }
  };

  const loadChildNodes = async (key: TTreeKey) => {
    try {
      const { id } = parseTreeKey(key);

      setState((current) => {
        if (!current.ui[key]) {
          current.ui[key] = {
            key,
            dataId: id,
            children: [],
            isLoading: true,
          };
        }

        current.loadedKeys.add(key);

        current.ui[key].isLoading = true;
      });

      const { items } = await api.getTreeNodes({ parentId: id });

      processTreeNodes(items);
      setState((current) => {
        if (current.ui[key]) {
          current.ui[key].children = items.map((item) => getTreeKey(item));
          current.ui[key].isLoading = false;
        }

        if (current.data[id]) {
          current.data[id].isEmpty = items.length === 0;
        }
      });
    } catch (error) {
      rum.logError({ error, block: 'entities.tree.model.useTreeStore.loadChildNodes' });
      setState((current) => {
        if (current.ui[key]) {
          current.ui[key].isLoading = false;
        }

        current.loadedKeys.delete(key);
      });
      throw error;
    }
  };

  const selectKey = (selectedKey: TTreeKey | null) => {
    setState({ selectedKey });
  };

  const addExpandedKey = (key: TTreeKey) =>
    setState((current) => {
      current.expandedKeys.add(key);
    });

  const removeExpandedKey = (key: TTreeKey) =>
    setState((current) => {
      current.expandedKeys.delete(key);
    });

  const loadTreeByPath = async (path: Pick<TTreePathItem, 'id' | 'type' | 'parentId'>[], force = false) => {
    const signal = getAbortSignal('loadTreeByPath');
    const loadedKeys = getState().loadedKeys;
    const keys = path
      .filter((value) => value.type === TreeNodeType.FOLDER)
      .map(({ id, parentId }) => getTreeKey({ id, parentId }));

    setState((current) => {
      keys.forEach((key) => current.expandedKeys.add(key));
    });

    const keysToLoad = keys.filter((key) => force || !loadedKeys.has(key));

    await Promise.all(keysToLoad.map((key) => loadChildNodes(key)));

    const leaf = path.at(-1);

    if (!signal.aborted && leaf) {
      selectKey(getTreeKey(leaf));
    }
  };

  const getTreeNodeByKey = (key: TTreeKey) => {
    const state = getState();
    const ui = state.ui[key];
    const data = ui ? state.data[ui.dataId] : null;

    if (ui && data) {
      return {
        ui,
        data,
      };
    }

    return {
      ui: null,
      data: null,
    };
  };

  const getDataById = (id: TTreeItemId): TTreeNode | null => {
    return getState().data[id] ?? null;
  };

  const localUpdateData = (item: Partial<TTreeItem> & { id: TTreeItemId }) => {
    setState((current) => {
      const currentData = current.data[item.id];

      if (currentData) {
        Object.assign(currentData, item);
      }
    });
  };

  const localDeleteData = (id: TTreeItemId) => {
    setState((current) => {
      const data = current.data[id];

      if (data) {
        delete current.data[id];

        data.parentIds.forEach((parentId) => {
          const treeKey = getTreeKey({ id, parentId });

          delete current.ui[treeKey];

          if (parentId) {
            const parentData = current.data[parentId];

            if (parentData) {
              parentData.parentIds.forEach((grandParentId: TTreeItemId | null) => {
                const parentKey = getTreeKey({ id: parentId, parentId: grandParentId });

                if (current.ui[parentKey]?.children) {
                  current.ui[parentKey].children = current.ui[parentKey].children.filter(
                    (childKey) => childKey !== treeKey,
                  );

                  if (current.data[parentId]) {
                    current.data[parentId].isEmpty = current.ui[parentKey].children.length === 0;
                  }
                }
              });
            }
          }
        });
      }
    });
  };

  const reloadChildNodes = async (id: TTreeItemId) => {
    const parentIds = getState().data[id]?.parentIds || [];

    await Promise.all(
      parentIds?.map((parentId) => {
        const key = getTreeKey({ id, parentId });

        return loadChildNodes(key);
      }),
    );
  };

  return {
    init,
    loadChildNodes,
    selectKey,
    addExpandedKey,
    removeExpandedKey,
    loadTreeByPath,
    getTreeNodeByKey,
    getDataById,
    localUpdateData,
    localDeleteData,
    reloadChildNodes,
  };
});

const {
  init,
  loadChildNodes,
  getTreeNodeByKey,
  getDataById,
  localUpdateData,
  loadTreeByPath,
  selectKey,
  localDeleteData,
  reloadChildNodes,
} = useTreeStore.getState();

export const treeModel = {
  init,
  loadChildNodes,
  getTreeNodeByKey,
  getDataById,
  localUpdateData,
  loadTreeByPath,
  selectKey,
  localDeleteData,
  reloadChildNodes,
};
