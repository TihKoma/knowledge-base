import { Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { type TAnswer } from 'entities/question';
import type { Language } from 'shared/ui/LanguageToggler';

import { AnswerItem } from '../AnswerItem';
import { EmptyState } from '../EmptyState';

import s from './AnswersSection.module.scss';

export type TAnswersSectionProps = {
  title: string;
  answers: TAnswer[];
  language: Language;
  defaultExpanded?: boolean;
  emptyTitle: string;
  emptyDescription: string;
};

export const AnswersSection: FC<TAnswersSectionProps> = (props) => {
  const { title, answers, language, defaultExpanded, emptyTitle, emptyDescription } = props;

  return (
    <>
      <Text variant={'subheader-2'} className={s.sectionTitle}>
        {title}
      </Text>
      {answers.length === 0 ? (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : (
        answers.map((answer) => (
          <AnswerItem key={answer.id} answer={answer} language={language} defaultExpanded={defaultExpanded} />
        ))
      )}
    </>
  );
};
