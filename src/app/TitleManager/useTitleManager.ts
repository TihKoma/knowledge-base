import { useEffect, useMemo } from 'react';
import { matchPath, useLocation } from 'react-router';

import { useFolderStore } from 'entities/folder';
import { useQuestionStore } from 'entities/question';
import { Routes } from 'shared/constants/routes';
import { useShallow } from 'shared/lib/zustand';

import { useTranslation } from './TitleManager.i18n';

const normalizePathname = (pathname: string) => {
  if (pathname === Routes.HOME) {
    return pathname;
  }

  return pathname.endsWith('/') ? pathname : `${pathname}/`;
};

type TEntityState = {
  data?: { id: number | string; nameRu: string; nameEn?: string | null } | null;
  isLoading: boolean;
  error: unknown;
  failedId?: string | number | null;
};

type TEntityData = {
  id: number | string | null;
  nameRu: string | null;
  nameEn: string | null;
  isLoading: boolean;
  hasError: boolean;
  failedId: string | number | null;
};

const selector = (state: TEntityState): TEntityData => ({
  id: state.data?.id ?? null,
  nameRu: state.data?.nameRu ?? null,
  nameEn: state.data?.nameEn ?? null,
  isLoading: state.isLoading,
  hasError: Boolean(state.error),
  failedId: state.failedId ?? null,
});

export const useTitleManager = () => {
  const { pathname } = useLocation();
  const normalizedPathname = normalizePathname(pathname);
  const { t, i18n } = useTranslation();

  const folder = useFolderStore(useShallow(selector));
  const question = useQuestionStore(useShallow(selector));

  const title = useMemo(() => {
    const folderMatch = matchPath({ path: Routes.FOLDER, end: true }, normalizedPathname);
    const questionMatch = matchPath({ path: Routes.QUESTION, end: true }, normalizedPathname);

    let nextTitle: string | null = null;
    let isNotFound = false;

    const getEntityTitle = (entity: TEntityData) => {
      return i18n.language === 'en' ? entity.nameEn || entity.nameRu : entity.nameRu;
    };

    if (normalizedPathname === Routes.HOME) {
      nextTitle = t('defaultTitle');
    } else if (folderMatch) {
      const { folderId } = folderMatch.params;
      const folderTitle = getEntityTitle(folder);
      const isCorrectId = String(folderId) === String(folder.id);

      if (isCorrectId && folderTitle) {
        nextTitle = folderTitle;
      } else if (!folder.isLoading) {
        const isErrorForCurrentId = folder.hasError && String(folder.failedId) === String(folderId);

        if (isErrorForCurrentId || (isCorrectId && !folderTitle)) {
          isNotFound = true;
        }
      }
    } else if (questionMatch) {
      const { questionId } = questionMatch.params;
      const questionTitle = getEntityTitle(question);
      const isCorrectId = String(questionId) === String(question.id);

      if (isCorrectId && questionTitle) {
        nextTitle = questionTitle;
      } else if (!question.isLoading) {
        const isErrorForCurrentId = question.hasError && String(question.failedId) === String(questionId);

        if (isErrorForCurrentId || (isCorrectId && !questionTitle)) {
          isNotFound = true;
        }
      }
    } else {
      isNotFound = true;
    }

    if (isNotFound) {
      nextTitle = t('notFoundTitle');
    }

    return nextTitle;
  }, [folder, normalizedPathname, question, t, i18n.language]);

  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);
};
