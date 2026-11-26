import { Label as GLabel, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';
import { useWatch } from 'react-hook-form';

import { TEST_ID } from 'shared/constants/testId';
import SuitcaseIcon from 'shared/icons/suitcase_16.svg?react';
import UserIcon from 'shared/icons/user_16.svg?react';
import { suggestDataProviders } from 'shared/ui/Suggest';
import { useErrorMessage } from 'shared/ui/form/useErrorMessage';

import { useTranslation } from '../../../lib';
import {
  type TAnswerFormPayload,
  type TAnswerFormState,
  useAnswerTemplateField,
  useAudienceOptionDecorators,
} from '../../../model';
import { AnswerLabel } from '../AnswerLabel';
import { SuggestPopup } from '../components';

import s from '../Answer.module.scss';

export type TAudiencesFieldProps = {
  isEditMode?: boolean;
};

export const AudiencesField: FC<TAudiencesFieldProps> = ({ isEditMode }) => {
  const { t } = useTranslation();
  const { isVisible, isDisabled, isRequired } = useAnswerTemplateField('audiences');
  const audiencesError = useErrorMessage<keyof TAnswerFormPayload>('audiences');

  const id = useWatch<TAnswerFormState, 'id'>({ name: 'id' });
  const legalEntity = useWatch<TAnswerFormState, 'legalEntity'>({ name: 'legalEntity' }) ?? [];
  const subdivision = useWatch<TAnswerFormState, 'subdivision'>({ name: 'subdivision' }) ?? [];

  const { decorateLegalEntityOptions, decorateSubdivisionOptions } = useAudienceOptionDecorators({
    id,
    legalEntity,
    subdivision,
  });

  if (!isVisible) {
    return null;
  }

  const renderLegalEntityLabels = () =>
    legalEntity.length > 0 ? (
      legalEntity.map(({ name }) => (
        <GLabel key={name} size={'xs'} theme={'unknown'}>
          {name}
        </GLabel>
      ))
    ) : (
      <GLabel size={'xs'} theme={'unknown'}>
        {t('all')}
      </GLabel>
    );

  const renderSubdivisionLabels = () =>
    subdivision.length > 0 ? (
      subdivision.map(({ label }) => (
        <GLabel key={label} size={'xs'} theme={'unknown'}>
          {label}
        </GLabel>
      ))
    ) : (
      <GLabel size={'xs'} theme={'unknown'}>
        {t('all')}
      </GLabel>
    );

  return (
    <>
      <div className={s.formField} data-qa={TEST_ID.formField}>
        <AnswerLabel label={t('legalEntity')} icon={UserIcon} isEditMode={isEditMode} isRequired={isRequired} />
        <div className={clsx(s.value, s.valueLabels)}>
          {isEditMode ? (
            <SuggestPopup
              name={'legalEntity'}
              multiple
              {...suggestDataProviders.legalEntity}
              decorateOptions={decorateLegalEntityOptions}
              disabled={isDisabled}
            />
          ) : (
            renderLegalEntityLabels()
          )}
        </div>
      </div>

      <div className={s.formField} data-qa={TEST_ID.formField}>
        <AnswerLabel label={t('subdivision')} icon={SuitcaseIcon} isEditMode={isEditMode} isRequired={isRequired} />
        <div className={clsx(s.value, s.valueLabels)}>
          {isEditMode ? (
            <SuggestPopup
              name={'subdivision'}
              multiple
              {...suggestDataProviders.subdivisions}
              decorateOptions={decorateSubdivisionOptions}
              disabled={isDisabled}
            />
          ) : (
            renderSubdivisionLabels()
          )}
        </div>
      </div>

      {audiencesError ? (
        <Text variant={'body-1'} color={'danger'} className={s.fullWidthError}>
          {audiencesError}
        </Text>
      ) : null}
    </>
  );
};
