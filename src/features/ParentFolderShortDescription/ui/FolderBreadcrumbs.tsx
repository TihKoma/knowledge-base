import { Folder } from '@gravity-ui/icons';
import { Icon, Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { type TFolderPathItem } from 'entities/folder';
import { Routes, getRoute } from 'shared/constants/routes';

import s from './ParentFolderShortDescriptionModal.module.scss';

const BreadcrumbSeparator: FC = () => (
  <Text className={s.breadcrumbSeparator} variant={'body-1'} color={'secondary'} tabIndex={-1}>
    /
  </Text>
);

export const FolderBreadcrumbs: FC<{ pathItems: TFolderPathItem[] }> = ({ pathItems }) => {
  const currentItem = pathItems.at(-1);

  if (!currentItem) return null;

  const firstParent = pathItems.length >= 2 ? pathItems[0] : undefined;
  const hasCollapsedItems = pathItems.length > 2;

  return (
    <div className={s.folderLocation}>
      <Icon data={Folder} size={16} className={s.folderIcon} />
      <div className={s.breadcrumbs}>
        {firstParent ? (
          <>
            <Text
              as={'a'}
              className={s.breadcrumbLink}
              href={getRoute(Routes.FOLDER, { folderId: firstParent.id })}
              target={'_blank'}
              rel={'noopener noreferrer'}
              variant={'body-1'}
              color={'secondary'}
              ellipsis
              title={firstParent.name}
              tabIndex={-1}
            >
              {firstParent.name}
            </Text>
            <BreadcrumbSeparator />
          </>
        ) : null}
        {hasCollapsedItems ? (
          <>
            <Text
              className={s.breadcrumbSeparator}
              variant={'body-1'}
              color={'secondary'}
              tabIndex={-1}
              title={pathItems
                .slice(1, -1)
                .map((item) => item.name)
                .join(' / ')}
            >
              ...
            </Text>
            <BreadcrumbSeparator />
          </>
        ) : null}
        <Text
          as={'a'}
          className={s.breadcrumbLink}
          href={getRoute(Routes.FOLDER, { folderId: currentItem.id })}
          target={'_blank'}
          rel={'noopener noreferrer'}
          variant={'subheader-1'}
          color={'primary'}
          ellipsis
          title={currentItem.name}
          tabIndex={-1}
        >
          {currentItem.name}
        </Text>
      </div>
    </div>
  );
};
