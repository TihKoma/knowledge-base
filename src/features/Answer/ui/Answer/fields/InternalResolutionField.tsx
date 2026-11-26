import { clsx } from 'clsx';
import { type FC } from 'react';
import { useWatch } from 'react-hook-form';

import { TEST_ID } from 'shared/constants/testId';
import { YfmPreview } from 'shared/ui/YfmPreview';

import { useTranslation } from '../../../lib';
import { type TAnswerFormState, useAnswerTemplateField } from '../../../model';
import { AnswerLabel } from '../AnswerLabel';
import { YfmEditor } from '../components';

import s from '../Answer.module.scss';

export type TInternalResolutionFieldProps = {
  isEditMode?: boolean;
  isFullscreen?: boolean;
};

export const InternalResolutionField: FC<TInternalResolutionFieldProps> = ({ isEditMode, isFullscreen }) => {
  const { t } = useTranslation();
  const { isVisible, isDisabled, isRequired, resolveValue } = useAnswerTemplateField('internalResolution');
  const value = useWatch<TAnswerFormState, 'internalResolution'>({ name: 'internalResolution' }) ?? '';

  if (!isVisible) {
    return null;
  }

  const displayed = resolveValue('internalResolution', value, isEditMode);

  return (
    <div className={s.bodyField} data-qa={TEST_ID.formField}>
      <AnswerLabel label={t('internalResolution')} view={'header'} isEditMode={isEditMode} isRequired={isRequired} />
      <div className={clsx(s.value, s.valueNotAligned)}>
        {isEditMode && !isDisabled ? (
          <YfmEditor
            name={'internalResolution'}
            editorClassName={clsx(s.yfmEditor, { [s.yfmEditorFullscreen]: isFullscreen })}
          />
        ) : (
          <YfmPreview className={clsx(s.yfm, s.yfmComplementary)} content={displayed} />
        )}
      </div>
    </div>
  );
};
