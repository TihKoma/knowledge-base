import { Disclosure, Divider, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import { useQuestionStore } from 'entities/question';
import RepeatIcon from 'shared/icons/repeat_16.svg?react';
import UserIcon from 'shared/icons/user_16.svg?react';

import { useAnswerDetailsSection, useTranslation } from '../../lib';
import { AnswerTemplateConfigProvider } from '../../model';

import {
  AnswerTypeField,
  AudiencesField,
  IntegrationsField,
  InternalResolutionField,
  MacrosField,
  ResponseTemplateField,
  ReviewPeriodField,
  StaffUsersField,
  StatusField,
} from './fields';

import s from './Answer.module.scss';

export type TAnswerContent = {
  isEditMode?: boolean;
  isFullscreen?: boolean;
};

export const AnswerContent: FC<TAnswerContent> = ({ isEditMode, isFullscreen }) => {
  const { t } = useTranslation();
  const questionName = useQuestionStore((state) => state.data?.nameRu ?? state.data?.nameEn ?? '');
  const { detailsExpanded, handleDetailsDisclosureUpdate } = useAnswerDetailsSection();

  return (
    <AnswerTemplateConfigProvider>
      <div className={clsx(s.answerContent, { [s.answerContentFullscreen]: isFullscreen })}>
        <div className={s.questionName}>
          <Text variant={'header-1'}>{questionName}</Text>
          <Divider />
        </div>

        <Disclosure
          className={s.detailsDisclosure}
          size={'l'}
          arrowPosition={'end'}
          expanded={detailsExpanded}
          onUpdate={handleDetailsDisclosureUpdate}
          summary={t('detailsDisclosureTitle')}
        >
          <div className={s.details}>
            <AudiencesField isEditMode={isEditMode} />
            <AnswerTypeField isEditMode={isEditMode} />
            <StatusField isEditMode={isEditMode} />
            <MacrosField isEditMode={isEditMode} />
            <StaffUsersField name={'editors'} label={t('editorStaffName')} icon={UserIcon} isEditMode={isEditMode} />
            <StaffUsersField name={'experts'} label={t('expertStaffName')} icon={RepeatIcon} isEditMode={isEditMode} />
            <ReviewPeriodField isEditMode={isEditMode} />
            <IntegrationsField isEditMode={isEditMode} />
          </div>
        </Disclosure>

        <div className={s.body}>
          <InternalResolutionField isEditMode={isEditMode} isFullscreen={isFullscreen} />
          <ResponseTemplateField lang={'ru'} isEditMode={isEditMode} />
          <ResponseTemplateField lang={'en'} isEditMode={isEditMode} />
        </div>
      </div>
    </AnswerTemplateConfigProvider>
  );
};
