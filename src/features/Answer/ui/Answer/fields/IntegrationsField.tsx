import { Checkbox as GCheckbox, Label as GLabel } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';
import { useWatch } from 'react-hook-form';

import { TEST_ID } from 'shared/constants/testId';
import IntegrationsIcon from 'shared/icons/integrations_16.svg?react';

import { useTranslation } from '../../../lib';
import { type TAnswerFormState, useAnswerTemplateField } from '../../../model';
import { AnswerLabel } from '../AnswerLabel';
import { Checkbox as FormCheckbox } from '../components';

import s from '../Answer.module.scss';

export type TIntegrationsFieldProps = {
  isEditMode?: boolean;
};

export const IntegrationsField: FC<TIntegrationsFieldProps> = ({ isEditMode }) => {
  const { t } = useTranslation();
  const hdportal = useAnswerTemplateField('integrationWithHdportal');
  const aiAgent = useAnswerTemplateField('integrationWithAiAgent');
  const hdportalValue = useWatch<TAnswerFormState, 'integrationWithHdportal'>({ name: 'integrationWithHdportal' });
  const aiAgentValue = useWatch<TAnswerFormState, 'integrationWithAiAgent'>({ name: 'integrationWithAiAgent' });

  const isContainerVisible = hdportal.isVisible || aiAgent.isVisible;

  if (!isContainerVisible) {
    return null;
  }

  const displayedHdportal = hdportal.resolveValue('integrationWithHdportal', hdportalValue ?? false, isEditMode);
  const displayedAiAgent = aiAgent.resolveValue('integrationWithAiAgent', aiAgentValue ?? false, isEditMode);

  const renderHdportalEditControl = () =>
    hdportal.isDisabled ? (
      <GCheckbox checked={displayedHdportal} disabled content={t('helpyIntegration')} />
    ) : (
      <FormCheckbox name={'integrationWithHdportal'} content={t('helpyIntegration')} />
    );

  const renderAiAgentEditControl = () =>
    aiAgent.isDisabled ? (
      <GCheckbox checked={displayedAiAgent} disabled content={t('aiAgentIntegration')} />
    ) : (
      <FormCheckbox name={'integrationWithAiAgent'} content={t('aiAgentIntegration')} />
    );

  return (
    <div className={s.formField} data-qa={TEST_ID.formField}>
      <AnswerLabel label={t('integrations')} icon={IntegrationsIcon} />
      <div className={clsx(s.value, s.integrations, { [s.integrationsEditMode]: isEditMode })}>
        {isEditMode ? (
          <>
            {hdportal.isVisible ? renderHdportalEditControl() : null}
            {aiAgent.isVisible ? renderAiAgentEditControl() : null}
          </>
        ) : (
          <>
            {hdportal.isVisible && displayedHdportal ? (
              <GLabel theme={'info'} size={'s'}>
                {t('helpyIntegration')}
              </GLabel>
            ) : null}
            {aiAgent.isVisible && displayedAiAgent ? (
              <GLabel theme={'info'} size={'s'}>
                {t('aiAgentIntegration')}
              </GLabel>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
};
