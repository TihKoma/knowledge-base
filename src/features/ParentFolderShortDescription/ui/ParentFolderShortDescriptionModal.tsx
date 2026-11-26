import { Dialog, DialogHeader } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { type TQuestionId } from 'entities/question';

import { useTranslation } from '../lib';
import { useFoldersMissingShortDescription } from '../model';

import { ParentFolderShortDescriptionModalContent } from './ParentFolderShortDescriptionModalContent';
import { ParentFolderShortDescriptionModalError } from './ParentFolderShortDescriptionModalError';
import { ParentFolderShortDescriptionModalLoading } from './ParentFolderShortDescriptionModalLoading';

import s from './ParentFolderShortDescriptionModal.module.scss';

type TParentFolderShortDescriptionModalProps = {
  questionId: TQuestionId;
  onSuccess: () => void;
  onCancel: () => void;
};

export const ParentFolderShortDescriptionModal: FC<TParentFolderShortDescriptionModalProps> = ({
  questionId,
  onSuccess,
  onCancel,
}) => {
  const { t } = useTranslation();
  const { folders, loadingError, isInitialLoading } = useFoldersMissingShortDescription(questionId, onSuccess);

  return (
    <Dialog className={s.container} open onClose={onCancel} hasCloseButton={!isInitialLoading}>
      <DialogHeader caption={t('shortDescriptionModalTitle')} />

      {isInitialLoading ? <ParentFolderShortDescriptionModalLoading onCancel={onCancel} /> : null}

      {loadingError ? <ParentFolderShortDescriptionModalError onCancel={onCancel} /> : null}

      {folders ? (
        <ParentFolderShortDescriptionModalContent folders={folders} onSuccess={onSuccess} onCancel={onCancel} />
      ) : null}
    </Dialog>
  );
};
