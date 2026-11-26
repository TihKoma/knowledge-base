import { clsx } from 'clsx';
import { type FC } from 'react';
import { useWatch } from 'react-hook-form';

import { TEST_ID } from 'shared/constants/testId';
import KeyIcon from 'shared/icons/key_16.svg?react';
import { CopyButton } from 'shared/ui/CopyButton';
import { suggestDataProviders } from 'shared/ui/Suggest';

import { logCopyMacros, useTranslation } from '../../../lib';
import { type TAnswerFormState, useAnswerTemplateField } from '../../../model';
import { AnswerLabel } from '../AnswerLabel';
import { SuggestPopup } from '../components';

import s from '../Answer.module.scss';

export type TMacrosFieldProps = {
  isEditMode?: boolean;
};

export const MacrosField: FC<TMacrosFieldProps> = ({ isEditMode }) => {
  const { t } = useTranslation();
  const { isVisible, isDisabled, isRequired } = useAnswerTemplateField('macros');
  const id = useWatch<TAnswerFormState, 'id'>({ name: 'id' });
  const macros = useWatch<TAnswerFormState, 'macros'>({ name: 'macros' }) ?? [];

  if (!isVisible) {
    return null;
  }

  return (
    <div className={s.formField} data-qa={TEST_ID.formField}>
      <AnswerLabel label={t('macros')} icon={KeyIcon} isEditMode={isEditMode} isRequired={isRequired} />
      <div className={clsx(s.value, s.valueLabels)}>
        {isEditMode ? (
          <SuggestPopup name={'macros'} {...suggestDataProviders.macros} multiple disabled={isDisabled} />
        ) : (
          macros.map(({ key, label }) => (
            <CopyButton
              key={key}
              data={label!}
              iconSide={'right'}
              view={'normal'}
              size={'xs'}
              onCopy={() => id && logCopyMacros({ answer: id, macros: key! })}
            >
              {label}
            </CopyButton>
          ))
        )}
      </div>
    </div>
  );
};
