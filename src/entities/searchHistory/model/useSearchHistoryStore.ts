import { createStore } from 'shared/lib/zustand';

import { searchHistoryLocalStorage } from '../lib';

import { type TNormalizedHistoryItems, type TSearchHistoryItem, type TSearchHistoryState } from './types';

const MAX_ITEMS_COUNT = 10;

const initialState: TSearchHistoryState = {
  items: {},
  order: [],
};

export const useSearchHistoryStore = createStore(initialState, (setState) => {
  const addItem = (item: TSearchHistoryItem) => {
    setState((state) => {
      const items: TNormalizedHistoryItems = { ...state.items, [item.id]: item };
      const order = [...new Set([item.id, ...state.order])]
        .filter((id) => Boolean(items[id]))
        .slice(0, MAX_ITEMS_COUNT);

      state.items = Object.fromEntries(order.map((id) => [id, items[id]]).filter(([_, item]) => Boolean(item)));
      state.order = order;
    });
  };

  const updateItem = (update: Pick<TSearchHistoryItem, 'id'> & Partial<Omit<TSearchHistoryItem, 'id'>>) => {
    setState((state) => {
      const item = state.items[update.id];

      if (item) {
        Object.assign(item, update);
      }
    });
  };

  return {
    addItem,
    updateItem,
  };
});

const { addItem, updateItem } = useSearchHistoryStore.getState();

export const searchHistoryModel = { addItem, updateItem };

(searchHistoryLocalStorage.data.items || []).toReversed().forEach((item) => addItem(item));
window.addEventListener('beforeunload', () => {
  const { items, order } = useSearchHistoryStore.getState();
  const orderedItems = order.map((id) => items[id]).filter(Boolean) as TSearchHistoryItem[];

  searchHistoryLocalStorage.save({ items: orderedItems });
});
