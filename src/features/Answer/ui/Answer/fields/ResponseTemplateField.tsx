import { TextArea as GTextArea, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';
import { useWatch } from 'react-hook-form';

import { TEST_ID } from 'shared/constants/testId';
import { CopyButton } from 'shared/ui/CopyButton';
import { Linkify } from 'shared/ui/Linkify';
import { TranslateButton, useAutoTranslatePlainTextButton } from 'shared/ui/form';

import { logCopyAnswer, useTranslation } from '../../../lib';
import { type TAnswerFormState, useAnswerTemplateField } from '../../../model';
import { AnswerLabel } from '../AnswerLabel';
import { TextArea } from '../components';

import s from '../Answer.module.scss';

export type TResponseTemplateFieldLang = 'ru' | 'en';

export type TResponseTemplateFieldProps = {
  lang: TResponseTemplateFieldLang;
  isEditMode?: boolean;
};

const FIELD_BY_LANG = {
  ru: 'responseTemplateRu',
  en: 'responseTemplateEn',
} as const;

const PLACEHOLDER_BY_LANG = {
  ru: 'responseTemplateRuPlaceholder',
  en: 'responseTemplateEnPlaceholder',
} as const;

export const ResponseTemplateField: FC<TResponseTemplateFieldProps> = ({ lang, isEditMode }) => {
  const { t } = useTranslation();
  const fieldName = FIELD_BY_LANG[lang];
  const { isVisible, isDisabled, isRequired, resolveValue } = useAnswerTemplateField(fieldName);
  const id = useWatch<TAnswerFormState, 'id'>({ name: 'id' });
  const rawValue = useWatch<TAnswerFormState>({ name: fieldName }) ?? '';
  const translateProps = useAutoTranslatePlainTextButton<TAnswerFormState>({
    nameRu: 'responseTemplateRu',
    nameEn: 'responseTemplateEn',
  });

  if (!isVisible) {
    return null;
  }

  const displayed = resolveValue(fieldName, rawValue as string, isEditMode);
  const placeholder = t(PLACEHOLDER_BY_LANG[lang]);
  const isEn = lang === 'en';
  const showTranslate = isEn && isEditMode && !isDisabled;

  const renderEditContent = () =>
    isDisabled ? (
      <GTextArea value={displayed} className={s.templateTextArea} placeholder={placeholder} disabled />
    ) : (
      <TextArea name={fieldName} className={s.templateTextArea} placeholder={placeholder} />
    );

  return (
    <div className={s.bodyField} data-qa={TEST_ID.formField}>
      <AnswerLabel
        label={t(fieldName)}
        view={'header'}
        isEditMode={isEditMode}
        isRequired={isRequired}
        after={
          showTranslate ? <TranslateButton {...translateProps}>{`${t('translate')} EN`}</TranslateButton> : undefined
        }
      />
      <div className={clsx(s.value, s.valueNotAligned, { [s.valueColumn]: isEn })}>
        {isEditMode ? (
          renderEditContent()
        ) : (
          <div className={s.responseTemplateContainer}>
            <Text className={s.responseTemplate} variant={'body-short'} color={'complementary'}>
              <Linkify>{displayed}</Linkify>
            </Text>
            <CopyButton data={displayed} className={s.copyResponseTemplate} onCopy={() => logCopyAnswer(id)}>
              {t('copy')}
            </CopyButton>
          </div>
        )}
      </div>
    </div>
  );
};
