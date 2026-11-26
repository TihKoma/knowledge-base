import { useEffect, useState } from 'react';

import { type TFolderWithPath } from 'entities/folder';
import { type TQuestionId, questionApi } from 'entities/question';
import { showErrorToast } from 'shared/lib/errors';
import { rum } from 'shared/lib/rum';

import { useTranslation } from '../lib';

export const useFoldersMissingShortDescription = (questionId: TQuestionId, onSuccess: () => void) => {
  const { t } = useTranslation();
  const [folders, setFolders] = useState<TFolderWithPath[] | null>(null);
  const [loadingError, setLoadingError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    questionApi
      .getParentFoldersMissingShortDescription(questionId)
      .then((data) => {
        if (cancelled) {
          return;
        }

        if (data.items.length === 0) {
          onSuccess();

          return;
        }

        setFolders(data.items);
      })
      .catch((error) => {
        rum.logError({
          error,
          block: 'features.ParentFolderShortDescription.model.useFoldersMissingShortDescription',
        });

        if (!cancelled) {
          showErrorToast({ error, title: t('shortDescriptionLoadingError') });
          setLoadingError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [questionId, onSuccess, t]);

  const isInitialLoading = !folders && !loadingError;

  return { folders, loadingError, isInitialLoading };
};
