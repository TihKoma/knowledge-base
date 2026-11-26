import { File, FileQuestion, Folder } from '@gravity-ui/icons';
import { Button, Icon, type IconData, type TableColumnConfig, Text } from '@gravity-ui/uikit';
import { useEvent } from '@yandex-infradev/shared/hooks';
import { useMemo } from 'react';
import { useNavigate } from 'react-router';

import { useFolderStore, useIsRootFolder } from 'entities/folder';
import { type TTreeItem, TreeNodeType, getTreeKey, treeModel, useTreeStore } from 'entities/tree';
import { UserRole, useUserHasRole } from 'entities/user';
import { useDeleteQuestionClick } from 'features/DeleteQuestion';
import { Routes, getRoute } from 'shared/constants/routes';
import PlusIcon from 'shared/icons/plus_16.svg?react';
import TrashIcon from 'shared/icons/trash_16.svg?react';
import { useShallow } from 'shared/lib/zustand';

import { useTranslation } from '../../lib';
import { useAddFolderClick, useAddQuestionClick, useDeleteFolderClick } from '../../model';

import s from './Content.module.scss';

const FOOTER_ROW_ID = 'FOOTER_ROW_ID';

const ENTITY_TYPE_ICON: Record<TreeNodeType, IconData> = {
  [TreeNodeType.FOLDER]: Folder,
  [TreeNodeType.QUESTION]: FileQuestion,
};

export const useChildList = () => {
  const { t } = useTranslation();
  const [data, ui] = useTreeStore(useShallow((s) => [s.data, s.ui]));
  const [folderId, folderKey] = useFolderStore(
    useShallow(({ data }) => {
      if (!data) {
        return [null, null];
      }

      return [data.id, getTreeKey({ id: data.id, parentId: data.parentId })];
    }),
  );
  const isRootFolder = useIsRootFolder();

  const rows = useMemo<TTreeItem[]>(() => {
    if (!folderKey) {
      return [];
    }

    const children = ui[folderKey]?.children ?? [];
    const result: TTreeItem[] = [];

    children.forEach((key) => {
      const dataId = ui[key]?.dataId ?? '';
      const item = data[dataId];

      if (item) {
        result.push({
          ...item,
          parentId: folderId,
        });
      }
    });

    result.push({ id: FOOTER_ROW_ID, type: TreeNodeType.FOLDER, nameRu: '', nameEn: '', parentId: '', isEmpty: true });

    return result;
  }, [folderId, folderKey, data, ui]);

  const handleAddFolderClick = useAddFolderClick();
  const handleAddQuestionClick = useAddQuestionClick();
  const handleDeleteFolderClick = useDeleteFolderClick();
  const handleDeleteQuestionClick = useDeleteQuestionClick();

  const isUserAdmin = useUserHasRole(UserRole.Admin);

  const columns = useMemo<TableColumnConfig<TTreeItem>[]>(() => {
    return [
      {
        id: '',
        width: '100%',
        template: ({ id, nameRu, type }) => {
          if (id === FOOTER_ROW_ID) {
            return (
              <div className={s.childListFooter}>
                <Button
                  view={'flat-secondary'}
                  size={'m'}
                  pin={'brick-brick'}
                  className={s.button}
                  onClick={handleAddFolderClick}
                >
                  <Icon data={PlusIcon} />
                  {t('folder')}
                </Button>

                {!isRootFolder && (
                  <Button
                    view={'flat-secondary'}
                    size={'m'}
                    pin={'brick-brick'}
                    className={s.button}
                    onClick={handleAddQuestionClick}
                  >
                    <Icon data={PlusIcon} />
                    {t('question')}
                  </Button>
                )}
              </div>
            );
          }

          return (
            <div className={s.childListRow}>
              <Icon data={ENTITY_TYPE_ICON[type] ?? File} className={s.childListIcon} size={16} />
              <Text variant={'body-1'} ellipsis title={nameRu}>
                {nameRu}
              </Text>
              {isUserAdmin ? (
                <Button
                  className={s.deleteButton}
                  component={'div'}
                  view={'flat-secondary'}
                  size={'m'}
                  tabIndex={-1}
                  onClick={(event) => {
                    event.stopPropagation();

                    if (type === TreeNodeType.FOLDER) {
                      handleDeleteFolderClick(id, nameRu);
                    } else {
                      handleDeleteQuestionClick(id, nameRu);
                    }
                  }}
                >
                  <Icon data={TrashIcon} />
                </Button>
              ) : null}
            </div>
          );
        },
      },
    ];
  }, [
    isUserAdmin,
    isRootFolder,
    handleAddFolderClick,
    t,
    handleAddQuestionClick,
    handleDeleteFolderClick,
    handleDeleteQuestionClick,
  ]);

  const navigate = useNavigate();
  const onRowClick = useEvent(({ id, type, parentId }: TTreeItem) => {
    if (id === FOOTER_ROW_ID) {
      return;
    }

    const href =
      type === TreeNodeType.FOLDER
        ? getRoute(Routes.FOLDER, { folderId: id })
        : `${getRoute(Routes.QUESTION, { questionId: id })}?parent_id=${parentId}`;

    const key = getTreeKey({ id, parentId });

    treeModel.selectKey(key);
    treeModel.loadChildNodes(key);
    navigate(href);
  });

  return {
    rows,
    columns,
    onRowClick,
  };
};
