import { Label as GLabel } from '@gravity-ui/uikit';
import { type FC, useMemo } from 'react';
import { useWatch } from 'react-hook-form';

import { AnswerType } from 'entities/question';
import { TEST_ID } from 'shared/constants/testId';
import TextIcon from 'shared/icons/text_16.svg?react';

import { useTranslation } from '../../../lib';
import { type TAnswerFormState, useAnswerTemplateContext } from '../../../model';
import { AnswerLabel } from '../AnswerLabel';
import { SegmentedRadioGroup } from '../components';

import s from '../Answer.module.scss';

export type TAnswerTypeFieldProps = {
  isEditMode?: boolean;
};

export const AnswerTypeField: FC<TAnswerTypeFieldProps> = ({ isEditMode }) => {
  const { t } = useTranslation();
  const { configs } = useAnswerTemplateContext();
  const type = useWatch<TAnswerFormState, 'answerType'>({ name: 'answerType' }) ?? AnswerType.QuickAnswer;

  const options = useMemo(() => {
    const result = configs.map((config) => {
      const label = config.name || t(config.type);

      return {
        value: config.type,
        content: label,
        title: label,
        disabled: config.disabled,
      };
    });

    if (!result.some((option) => option.value === type)) {
      result.push({ value: type, content: t(type), title: t(type), disabled: true });
    }

    return result;
  }, [configs, t, type]);

  const activeLabel = options.find((option) => option.value === type)?.content ?? t(type);

  return (
    <div className={s.formField} data-qa={TEST_ID.formField}>
      <AnswerLabel label={t('answerType')} icon={TextIcon} />
      <div className={s.value}>
        {isEditMode ? (
          <SegmentedRadioGroup name={'answerType'} size={'s'} options={options} />
        ) : (
          <GLabel size={'xs'} theme={'unknown'}>
            {activeLabel}
          </GLabel>
        )}
      </div>
    </div>
  );
};
