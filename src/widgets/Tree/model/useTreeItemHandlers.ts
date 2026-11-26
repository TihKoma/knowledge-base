import { type MouseEvent } from 'react';
import { useNavigate } from 'react-router';

import { TreeNodeType, parseTreeKey, useTreeStore } from 'entities/tree';
import { Routes, getRoute } from 'shared/constants/routes';
import { isNavigationBlocked } from 'shared/lib/useNavigationBlocker';

import { type TTreeItem } from './useTreeItems';

export const useTreeItemHandlers = () => {
  const navigate = useNavigate();
  const { loadChildNodes, expandedKeys, addExpandedKey, removeExpandedKey, selectKey } = useTreeStore();

  const onItemClick = (event: MouseEvent<HTMLDivElement>, item: TTreeItem) => {
    const { data, ui, isExpanded } = item;

    navigate(
      data.type === TreeNodeType.FOLDER
        ? getRoute(Routes.FOLDER, { folderId: data.id })
        : `${getRoute(Routes.QUESTION, { questionId: data.id })}?parent_id=${parseTreeKey(ui.key).parentId}`,
    );

    if (isNavigationBlocked()) {
      return;
    }

    selectKey(ui.key);

    if (!isExpanded) {
      onArrowClick(event, item);
    }
  };

  const onArrowClick = (event: MouseEvent<HTMLDivElement>, { data, ui, isLoaded }: TTreeItem) => {
    event.stopPropagation();
    const canExpand = data.type !== TreeNodeType.QUESTION;

    if (!canExpand) {
      return;
    }

    const needLoad = data.type === TreeNodeType.FOLDER && !data.isEmpty && !isLoaded;

    if (expandedKeys.has(ui.key)) {
      removeExpandedKey(ui.key);
    } else {
      addExpandedKey(ui.key);

      if (needLoad) {
        void loadChildNodes(ui.key);
      }
    }
  };

  return {
    onItemClick,
    onArrowClick,
  };
};
