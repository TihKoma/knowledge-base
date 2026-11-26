import { useEvent } from '@yandex-infradev/shared/hooks';
import { useNavigate } from 'react-router';

import { useContentFilterStore } from 'entities/contentFilter';
import { searchHistoryModel } from 'entities/searchHistory';
import { TreeNodeType } from 'entities/tree';
import { FeatureFlag, useFeatureFlag } from 'entities/user';
import { Routes, getRoute } from 'shared/constants/routes';

import { SearchEntityType, type TSearchItemV2 } from '../../../model';
import { type TNavigationEvent } from '../types';

type TUseSearchNavigationParams = {
  onClose: () => void;
};

export const useSearchNavigation = ({ onClose }: TUseSearchNavigationParams) => {
  const navigate = useNavigate();
  const openInNewTab = useFeatureFlag(FeatureFlag.OPEN_SEARCH_IN_NEW_TAB);

  const handleNavigate = useEvent((item: TSearchItemV2, event: TNavigationEvent) => {
    const { id, name, type, pathItems } = item;

    searchHistoryModel.addItem({ id, type, name, pathItems });

    const isAnswer = type === SearchEntityType.ANSWER;
    const questionId = isAnswer ? pathItems.find((pathItem) => pathItem.type === TreeNodeType.QUESTION)?.id : id;

    const baseUrl = getRoute(type === SearchEntityType.FOLDER ? Routes.FOLDER : Routes.QUESTION, {
      folderId: id,
      questionId: questionId ?? id,
    });

    const url = isAnswer ? `${baseUrl}?answer=${id}` : baseUrl;

    if (openInNewTab || event.ctrlKey || event.metaKey) {
      const login = useContentFilterStore.getState().user?.login;
      const fullUrl = new URL(url, window.location.origin);

      if (login) {
        fullUrl.searchParams.set('login', login);
      }

      window.open(fullUrl.toString(), '_blank');
    } else {
      navigate(url);
      onClose();
    }
  });

  return { handleNavigate };
};
