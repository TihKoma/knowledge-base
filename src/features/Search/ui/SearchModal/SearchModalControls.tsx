import { SegmentedRadioGroup } from '@gravity-ui/uikit';
import { type ChangeEvent, type FC, useMemo } from 'react';

import { FeatureFlag, useFeatureFlag } from 'entities/user';

import { useTranslation } from '../../lib';
import { SearchEntityType, useSearchStore } from '../../model';
import { UserFilter } from '../UserFilter';

import s from './SearchModal.module.scss';

const NULL_VALUE = 'null';

export const SearchModalControls: FC = () => {
  const { t } = useTranslation();
  const { entityType, setEntityType } = useSearchStore();
  const isSearchV2Enabled = useFeatureFlag(FeatureFlag.USE_SEARCH_V2);

  const handleChangeEntityType = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    if (value === NULL_VALUE) {
      setEntityType(null);
    } else {
      setEntityType(value as SearchEntityType);
    }
  };

  const options = useMemo(() => {
    const options = [
      { value: NULL_VALUE, content: t('searchTypeAll') },
      { value: SearchEntityType.QUESTION, content: t('searchTypeQuestions') },
      { value: SearchEntityType.FOLDER, content: t('searchTypeFolders') },
    ];

    if (isSearchV2Enabled) {
      options.splice(1, 0, { value: SearchEntityType.ANSWER, content: t('searchTypeAnswers') });
    }

    return options;
  }, [isSearchV2Enabled, t]);

  return (
    <div className={s.controls}>
      <SegmentedRadioGroup
        size={'m'}
        value={entityType ?? NULL_VALUE}
        onChange={handleChangeEntityType}
        options={options}
      />

      <UserFilter />
    </div>
  );
};
