import { ArrowRotateLeft } from '@gravity-ui/icons';
import { Button, Icon, Label, Text, Tooltip } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import { TEST_ID } from 'shared/constants/testId';

import { useTranslation } from '../../lib';
import { useResetReviewTimer } from '../../model';

import s from './ReviewTimerControl.module.scss';

export type TReviewTimerControlProps = {
  className?: string;
};

export const ReviewTimerControl: FC<TReviewTimerControlProps> = ({ className }) => {
  const { t } = useTranslation();
  const { remainingDays, isResetDisabled, isLoading, onReset } = useResetReviewTimer();

  if (remainingDays === null) {
    return null;
  }

  const remainingText = t('reviewDaysRemaining', { count: remainingDays });

  if (isResetDisabled) {
    return (
      <Label theme={'success'} size={'s'} className={className} data-qa={TEST_ID.questionPage.reviewTimerControl}>
        {remainingText}
      </Label>
    );
  }

  return (
    <div className={clsx(s.reviewTimerSplitButton, className)} data-qa={TEST_ID.questionPage.reviewTimerControl}>
      <span className={s.reviewTimerLabel}>
        <Text variant={'body-short'} color={'secondary'}>
          {remainingText}
        </Text>
      </span>
      <Tooltip content={t('resetTimerTooltip')} placement={'bottom'}>
        <Button
          className={s.reviewTimerResetButton}
          type={'button'}
          onClick={onReset}
          loading={isLoading}
          view={'flat'}
          size={'s'}
          aria-label={t('resetTimerTooltip')}
        >
          <Icon data={ArrowRotateLeft} size={16} />
        </Button>
      </Tooltip>
    </div>
  );
};
