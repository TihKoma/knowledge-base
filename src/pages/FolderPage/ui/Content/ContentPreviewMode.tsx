import { Table, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useState } from 'react';

import { useFolderStore } from 'entities/folder';
import { UserSettings, useUserSettings } from 'entities/user';
import { IssueBanner } from 'features/CreateIssue';
import { TEST_ID } from 'shared/constants/testId';
import { useShallow } from 'shared/lib/zustand';
import { Language, LanguageToggler } from 'shared/ui/LanguageToggler';
import { ModifyDate } from 'shared/ui/ModifyDate';
import { YfmPreview } from 'shared/ui/YfmPreview';
import { PathBreadcrumbs } from 'widgets/PathBreadcrumbs';

import { useTranslation } from '../../lib';

import { useChildList } from './useChildList';

import s from './Content.module.scss';

export type TContentPreviewModeProps = {
  className?: string;
};

export const ContentPreviewMode: FC<TContentPreviewModeProps> = ({ className }) => {
  const { t } = useTranslation();
  const [language, setLanguage] = useState(Language.RU);

  const [path = [], createdAt, updatedAt, name, description, shortDescription, internalResolution] = useFolderStore(
    useShallow((s) => [
      s.data?.pathItems,
      s.data?.createdAt,
      s.data?.updatedAt,
      (language === Language.RU ? s.data?.nameRu : s.data?.nameEn) ?? '',
      (language === Language.RU ? s.data?.descriptionRu : s.data?.descriptionEn) ?? '',
      (language === Language.RU ? s.data?.shortDescriptionRu : s.data?.shortDescriptionEn) ?? '',
      s.data?.internalResolution ?? '',
    ]),
  );
  const yaFormFeedback = useUserSettings(UserSettings.YaFormFeedback);
  const { columns, rows, onRowClick } = useChildList();
  const isEmpty = !description && !internalResolution && rows.length === 1;
  const showYaFormFeedback = Boolean(!isEmpty && yaFormFeedback);

  return (
    <div className={clsx(s.container, className)} data-qa={TEST_ID.folderPage.preview}>
      <div className={s.header}>
        {path.length > 1 && <PathBreadcrumbs className={s.breadcrumbs} path={path} />}
        <LanguageToggler className={s.languageToggler} value={language} onChange={setLanguage} />
      </div>

      <div className={s.title}>
        <Text variant={'display-2'}>{name}</Text>
        {createdAt ? <ModifyDate createdAt={createdAt} updatedAt={updatedAt} /> : null}
      </div>

      {Boolean(shortDescription) && (
        <div className={s.field}>
          <Text variant={'header-1'}>{t('shortDescription')}</Text>
          <Text variant={'body-1'}>{shortDescription}</Text>
        </div>
      )}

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

      <Table
        className={clsx(s.childList, { [s.childListEmpty]: rows.length === 1 })}
        data={rows}
        columns={columns}
        width={'max'}
        onRowClick={onRowClick}
        aria-label={t('childListAriaLabel')}
      />

      {showYaFormFeedback ? <IssueBanner url={yaFormFeedback!} /> : null}
    </div>
  );
};
