import { Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useQuestionStore } from 'entities/question';
import { UserSettings, useUserSettings } from 'entities/user';
import { IssueBanner } from 'features/CreateIssue';
import { Language, LanguageToggler } from 'shared/ui/LanguageToggler';
import { ModifyDate } from 'shared/ui/ModifyDate';
import { YfmPreview } from 'shared/ui/YfmPreview';
import { PathBreadcrumbs } from 'widgets/PathBreadcrumbs';

import { useTranslation } from '../../lib';
import { AnswersList } from '../AnswersList';

import s from './Content.module.scss';

type TContentPreviewModeProps = {
  className?: string;
};

export const ContentPreviewMode: FC<TContentPreviewModeProps> = ({ className }) => {
  const { t } = useTranslation();
  const [language, setLanguage] = useState(Language.RU);
  const [name, description, internalResolution, pathItems = [], answers = [], createdAt, updatedAt] = useQuestionStore(
    useShallow((s) => [
      (language === Language.RU ? s.data?.nameRu : s.data?.nameEn) ?? '',
      (language === Language.RU ? s.data?.descriptionRu : s.data?.descriptionEn) ?? '',
      s.data?.internalResolution ?? '',
      s.data?.pathItems,
      s.data?.answers,
      s.data?.createdAt,
      s.data?.updatedAt,
    ]),
  );
  const yaFormFeedback = useUserSettings(UserSettings.YaFormFeedback);
  const isEmpty = !description && !internalResolution && answers.length === 0;
  const showYaFormFeedback = Boolean(!isEmpty && yaFormFeedback);

  return (
    <div className={clsx(s.container, className)}>
      <div className={s.header}>
        <PathBreadcrumbs className={s.breadcrumbs} path={pathItems} />
        <LanguageToggler className={s.languageToggler} value={language} onChange={setLanguage} />
      </div>

      <div className={s.title}>
        <Text variant={'display-2'}>{name}</Text>
        {createdAt ? <ModifyDate createdAt={createdAt} updatedAt={updatedAt} /> : null}
      </div>

      {isEmpty ? (
        <Text variant={'body-1'} className={s.emptyPlaceholder}>
          {t('emptyPlaceholder')}
        </Text>
      ) : null}

      {Boolean(internalResolution) && (
        <div className={s.field}>
          <Text variant={'header-1'}>{t('internalResolution')}</Text>
          <YfmPreview content={internalResolution} />
        </div>
      )}

      {Boolean(description) && (
        <div className={s.field}>
          <Text variant={'header-1'}>{t('description')}</Text>
          <YfmPreview content={description} />
        </div>
      )}

      <AnswersList language={language} />

      {showYaFormFeedback ? <IssueBanner url={yaFormFeedback!} /> : null}
    </div>
  );
};
