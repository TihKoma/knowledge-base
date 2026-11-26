import { ChevronsCollapseUpRight, ChevronsExpandUpRight } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { type FC } from 'react';
import { useFormContext } from 'react-hook-form';

import { type TAnswerId } from 'entities/question';
import { UserRole, useUserHasRole } from 'entities/user';
import CloseIcon from 'shared/icons/close_16.svg?react';
import PencilIcon from 'shared/icons/pencil_16.svg?react';
import TrashIcon from 'shared/icons/trash_16.svg?react';

import { useTranslation } from '../../lib';
import { showDeleteAnswerModal } from '../DeleteAnswerModal';

import s from './Answer.module.scss';

export type TAnswerHeaderProps = {
  id?: TAnswerId;
  isEditMode?: boolean;
  setIsEditMode: (isEditMode: boolean) => void;
  onClose: () => void;
  onCancel: () => void;
  onSubmit: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
};

export const AnswerHeader: FC<TAnswerHeaderProps> = (props) => {
  const { id, isEditMode, setIsEditMode, onClose, onCancel, onSubmit, isFullscreen, onToggleFullscreen } = props;
  const { t } = useTranslation();
  const form = useFormContext();
  const isUserAdmin = useUserHasRole(UserRole.Admin);

  const fullscreenButton = (
    <Button
      className={s.headerLeftSection}
      view={'outlined'}
      size={'l'}
      onClick={onToggleFullscreen}
      title={t(isFullscreen ? 'collapseFullscreen' : 'expandFullscreen')}
    >
      <Icon data={isFullscreen ? ChevronsCollapseUpRight : ChevronsExpandUpRight} />
    </Button>
  );

  const deleteButtonHeader =
    id && isUserAdmin ? (
      <Button
        view={'outlined'}
        size={'l'}
        onClick={() => {
          showDeleteAnswerModal(id, onClose);
        }}
        title={t('deleteAnswer')}
      >
        <Icon fill={'black'} data={TrashIcon} />
      </Button>
    ) : null;

  return (
    <div className={s.header}>
      {isEditMode ? (
        <>
          <Button view={'outlined'} size={'l'} onClick={onClose} title={t('close')}>
            <Icon data={CloseIcon} />
          </Button>

          {fullscreenButton}
          {deleteButtonHeader}

          <Button view={'outlined'} size={'l'} onClick={onCancel} disabled={form.formState.isSubmitting}>
            {t('cancel')}
          </Button>

          <Button
            view={'action'}
            size={'l'}
            onClick={onSubmit}
            disabled={!form.formState.isDirty}
            loading={form.formState.isSubmitting}
          >
            {t('save')}
          </Button>
        </>
      ) : (
        <>
          <Button view={'outlined'} size={'l'} onClick={onClose} title={t('close')}>
            <Icon data={CloseIcon} />
          </Button>

          {fullscreenButton}
          {deleteButtonHeader}

          <Button view={'outlined'} size={'l'} onClick={() => setIsEditMode(true)} title={t('editAnswer')}>
            <Icon data={PencilIcon} />
          </Button>
        </>
      )}
    </div>
  );
};
