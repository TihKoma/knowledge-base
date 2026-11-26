import { ArrowUpRightFromSquare } from '@gravity-ui/icons';
import { Button, Icon, Text } from '@gravity-ui/uikit';
import { type MouseEvent } from 'react';

import { type TAnswer } from 'entities/question';
import { logCopyAnswer, logCopyMacros } from 'features/Answer';
import { CopyButton } from 'shared/ui/CopyButton';
import { Language } from 'shared/ui/LanguageToggler';
import { Linkify } from 'shared/ui/Linkify';
import { YfmPreview } from 'shared/ui/YfmPreview';

import { useTranslation } from '../../../lib';

import s from './AnswerItem.module.scss';

type Props = {
  answer: TAnswer;
  language: Language;
  onOpenDrawer: (event: MouseEvent) => void;
};

export const AnswerAdditionalContent = (props: Props) => {
  const { answer, language, onOpenDrawer } = props;
  const { t } = useTranslation();

  const responseTemplate = (language === Language.RU ? answer.responseTemplateRu : answer.responseTemplateEn) || '';

  return (
    <>
      {answer.internalResolution ? (
        <div className={s.section}>
          <Text variant={'subheader-2'}>{t('internalResolution')}:</Text>
          <YfmPreview content={answer.internalResolution} className={s.sectionBody} />
        </div>
      ) : null}

      <div className={s.section}>
        <Text variant={'subheader-2'}>{t('responseTemplate')}:</Text>
        <Text variant={'body-1'} className={s.responseTemplate}>
          <Linkify onLinkClick={(event) => event.stopPropagation()}>{responseTemplate}</Linkify>
        </Text>
        <CopyButton
          view={'normal'}
          size={'m'}
          className={s.copyButton}
          data={responseTemplate}
          onCopy={() => logCopyAnswer(answer.id)}
        >
          {t('copyAnswer')}
        </CopyButton>
      </div>

      {answer.macros.length > 0 && (
        <div className={s.section}>
          <Text variant={'subheader-2'}>{t('macros')}:</Text>
          <div className={s.macrosButtons}>
            {answer.macros.map((macro) => (
              <CopyButton
                key={macro.id}
                view={'normal'}
                size={'m'}
                data={macro.name}
                onCopy={() => logCopyMacros({ answer: answer.id, macros: macro.id })}
              >
                {macro.name}
              </CopyButton>
            ))}
          </div>
        </div>
      )}

      <div className={s.detailsButton}>
        <Button view={'action'} size={'m'} onClick={onOpenDrawer}>
          <Icon data={ArrowUpRightFromSquare} size={16} />
          {t('details')}
        </Button>
      </div>
    </>
  );
};
