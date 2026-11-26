import { useShallow } from 'zustand/react/shallow';

import { useQuestionStore } from 'entities/question';
import type { TLegalEntitySuggestValue, TSuggestBaseValue } from 'shared/ui/Suggest';

import { useTranslation } from '../../lib';
import type { TAnswerFormState } from '../types';

import { getLegalEntityOptionConflictId, hasAudienceOptionConflict } from './audienceConflicts';

type TUseAudienceOptionDecoratorsArgs = {
  id?: TAnswerFormState['id'];
  legalEntity?: Partial<TLegalEntitySuggestValue>[];
  subdivision?: Partial<TSuggestBaseValue>[];
};

export const useAudienceOptionDecorators = ({
  id,
  legalEntity = [],
  subdivision = [],
}: TUseAudienceOptionDecoratorsArgs) => {
  const answers = useQuestionStore(useShallow((s) => s.data?.answers ?? []));
  const { t } = useTranslation();

  const markOptionDisabled = <T extends TSuggestBaseValue>(option: T, isDisabled: boolean) => {
    return isDisabled ? { ...option, disabled: true, label: `${option.label} — ${t('answerAlreadyExists')}` } : option;
  };

  const decorateLegalEntityOptions = (
    options: TLegalEntitySuggestValue[],
    selectedLegalEntity: TLegalEntitySuggestValue[],
  ) => {
    return options.map((option) => {
      return markOptionDisabled(
        option,
        hasAudienceOptionConflict({
          answers,
          answerId: id,
          axis: 'legalEntity',
          optionId: getLegalEntityOptionConflictId({ option, options, legalEntity: selectedLegalEntity }),
          legalEntity: selectedLegalEntity,
          subdivision,
        }),
      );
    });
  };

  const decorateSubdivisionOptions = (options: TSuggestBaseValue[]) => {
    return options.map((option) => {
      return markOptionDisabled(
        option,
        hasAudienceOptionConflict({
          answers,
          answerId: id,
          axis: 'subdivision',
          optionId: option.key,
          legalEntity,
          subdivision,
        }),
      );
    });
  };

  return { decorateLegalEntityOptions, decorateSubdivisionOptions };
};
