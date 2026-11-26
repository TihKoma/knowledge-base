import { Button, Icon, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import { useQuestionStore } from 'entities/question';
import { showAnswerDrawer } from 'features/Answer';
import PlusIcon from 'shared/icons/plus_16.svg?react';
import type { Language } from 'shared/ui/LanguageToggler';

import { useTranslation } from '../../../lib';
import { AnswerItem } from '../AnswerItem';
import { AnswersSection } from '../AnswersSection';
import { EmptyState } from '../EmptyState';

import { useFilteredAnswers } from './useFilteredAnswers';
import { useShowAnswerFromSearchParams } from './useShowAnswerFromSearchParams';

import s from './AnswersList.module.scss';

export type TAnswersListProps = {
  className?: string;
  language: Language;
};

export const AnswersList: FC<TAnswersListProps> = (props) => {
  const { className, language } = props;
  const { t } = useTranslation();
  const answers = useQuestionStore((s) => s.data?.answers);

  useShowAnswerFromSearchParams();

  const { isFiltered, matched, others } = useFilteredAnswers(answers);

  const isEmpty = isFiltered ? matched.length + others.length === 0 : others.length === 0;

  const renderContent = () => {
    if (isEmpty) {
      return <EmptyState title={t('emptyHive')} description={t('emptyNoAnswers')} />;
    }

    if (isFiltered) {
      return (
        <>
          <AnswersSection
            title={t('matchedByContentFilter')}
            answers={matched}
            language={language}
            defaultExpanded
            emptyTitle={t('emptyHive')}
            emptyDescription={t('emptyNoMatches')}
          />

          <AnswersSection
            title={t('otherAnswers')}
            answers={others}
            language={language}
            emptyTitle={t('emptyHive')}
            emptyDescription={t('emptyNoOthers')}
          />
        </>
      );
    }

    return others.map((answer) => (
      <AnswerItem key={answer.id} answer={answer} language={language} defaultExpanded={others.length === 1} />
    ));
  };

  return (
    <div className={clsx(s.container, className, { [s.empty]: isEmpty })}>
      {!isEmpty && <Text variant={'header-1'}>{t('answers')}</Text>}

      <div className={s.list}>
        {renderContent()}

        <div className={s.footer}>
          <Button view={'flat-secondary'} size={'m'} onClick={() => showAnswerDrawer()}>
            <Icon data={PlusIcon} size={16} />
            {t('answer')}
          </Button>
        </div>
      </div>
    </div>
  );
};
