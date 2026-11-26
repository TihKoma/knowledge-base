import { type FC } from 'react';
import { useWatch } from 'react-hook-form';

import { TEST_ID } from 'shared/constants/testId';
import RepeatIcon from 'shared/icons/repeat_16.svg?react';
import { ReviewStatus } from 'shared/types';
import { ReviewStatusPicker } from 'widgets/ReviewStatusPicker';

import { useTranslation } from '../../../lib';
import { type TAnswerFormState, useUpdateAnswerStatus } from '../../../model';
import { AnswerLabel } from '../AnswerLabel';

import s from '../Answer.module.scss';

export type TStatusFieldProps = {
  isEditMode?: boolean;
};

export const StatusField: FC<TStatusFieldProps> = ({ isEditMode }) => {
  const { t } = useTranslation();
  const status = useWatch<TAnswerFormState, 'status'>({ name: 'status' }) ?? ReviewStatus.ACTUAL;
  const answerStatusHandler = useUpdateAnswerStatus(isEditMode);

  return (
    <div className={s.formField} data-qa={TEST_ID.formField}>
      <AnswerLabel label={t('status')} icon={RepeatIcon} />
      <div className={s.value}>
        <ReviewStatusPicker value={status} {...answerStatusHandler} />
      </div>
    </div>
  );
};
