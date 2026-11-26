import { ReachGoal, metrika } from 'shared/lib/metrika';
import { type TItemType } from 'shared/types';

import { SearchEntityType, type TSearchItemV2, type TSearchState, useSearchStore } from '../model';

type TAiSearchState = Omit<TSearchState, 'results'>;

const entityTypeAdapter = (type: SearchEntityType | null): TItemType => {
  switch (type) {
    case SearchEntityType.FOLDER: {
      return 'folder';
    }

    case SearchEntityType.QUESTION: {
      return 'question';
    }

    case SearchEntityType.ANSWER: {
      return 'answer';
    }

    case null: {
      return 'all';
    }
  }
};

class SearchLogger {
  private aiSearchState: TAiSearchState | null = null;

  setAiSearchState() {
    this.aiSearchState = useSearchStore.getState();
  }

  completeAiSearch = (selectedResult: string | null, items?: TSearchItemV2[] | null) => {
    if (!this.aiSearchState) return;

    const { value, entityType } = this.aiSearchState;

    const resultIds = items ? items.map((item) => item.id) : [];

    metrika.logReachGoal(ReachGoal.RUN_AI_SEARCH, {
      query: value,
      results: resultIds.join(','),
      type: entityTypeAdapter(entityType),
      selectedResult,
    });

    this.aiSearchState = null;
  };

  completeSimpleSearch = (selectedResult: string) => {
    const { value, results, entityType } = useSearchStore.getState();
    const resultIds = results.items ? results.items.map((item) => item.id) : [];

    metrika.logReachGoal(ReachGoal.RUN_SIMPLE_SEARCH, {
      query: value,
      results: resultIds.join(','),
      type: entityTypeAdapter(entityType),
      selectedResult,
    });
  };
}

export const searchLogger = new SearchLogger();
