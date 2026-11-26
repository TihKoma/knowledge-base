import { Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';
import { useWatch } from 'react-hook-form';

import { TEST_ID } from 'shared/constants/testId';
import ClockIcon from 'shared/icons/clock-arrow-rotate-left_16.svg?react';

import { useTranslation } from '../../../lib';
import { ReviewPeriodType, type TAnswerFormState, useAnswerTemplateField } from '../../../model';
import { ReviewTimerControl } from '../../ReviewTimerControl';
import { AnswerLabel } from '../AnswerLabel';
import { NumberInput, Select } from '../components';

import s from '../Answer.module.scss';

export type TReviewPeriodFieldProps = {
  isEditMode?: boolean;
};

export const ReviewPeriodField: FC<TReviewPeriodFieldProps> = ({ isEditMode }) => {
  const { t } = useTranslation();
  const { isVisible, isDisabled, isRequired, resolveValue } = useAnswerTemplateField('reviewPeriod');
  const reviewPeriod = useWatch<TAnswerFormState, 'reviewPeriod'>({ name: 'reviewPeriod' }) ?? 0;
  const reviewPeriodType =
    useWatch<TAnswerFormState, 'reviewPeriodType'>({ name: 'reviewPeriodType' }) ?? ReviewPeriodType.Day;

  if (!isVisible) {
    return null;
  }

  const displayedReviewPeriod = resolveValue('reviewPeriod', reviewPeriod, isEditMode);
  const displayedReviewPeriodType = resolveValue('reviewPeriodType', reviewPeriodType, isEditMode);

  const editorPeriodTypeMap = {
    [ReviewPeriodType.Day]: t('reviewPeriodDay', { count: reviewPeriod }),
    [ReviewPeriodType.Month]: t('reviewPeriodMonth', { count: reviewPeriod }),
    [ReviewPeriodType.Year]: t('reviewPeriodYear', { count: reviewPeriod }),
  };
  const displayPeriodTypeMap = {
    [ReviewPeriodType.Day]: t('reviewPeriodDay', { count: displayedReviewPeriod }),
    [ReviewPeriodType.Month]: t('reviewPeriodMonth', { count: displayedReviewPeriod }),
    [ReviewPeriodType.Year]: t('reviewPeriodYear', { count: displayedReviewPeriod }),
  };

  return (
    <div className={s.formField} data-qa={TEST_ID.formField}>
      <AnswerLabel label={t('reviewPeriod')} icon={ClockIcon} isEditMode={isEditMode} isRequired={isRequired} />
      <div className={clsx(s.value, s.reviewPeriod)}>
        {isEditMode && !isDisabled ? (
          <>
            <Text variant={'body-short'} color={'secondary'}>
              {t('reviewPeriodEvery', { count: reviewPeriod })}
            </Text>
            <NumberInput name={'reviewPeriod'} className={s.reviewPeriodInput} min={1} max={9999} size={'s'} />
            <Select
              size={'s'}
              className={s.reviewPeriodSelect}
              name={'reviewPeriodType'}
              multiple={false}
              options={Object.entries(editorPeriodTypeMap).map(([value, content]) => ({ value, content }))}
            />
          </>
        ) : (
          <Text variant={'body-short'} color={'primary'}>
            {t('reviewPeriodEvery', { count: displayedReviewPeriod })}
            &nbsp;
            {displayedReviewPeriod === 1 ? null : displayedReviewPeriod}
            &nbsp;
            {displayPeriodTypeMap[displayedReviewPeriodType]}
          </Text>
        )}
        <ReviewTimerControl className={s.reviewTimerControl} />
      </div>
    </div>
  );
};
