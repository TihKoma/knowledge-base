import { Thunderbolt } from '@gravity-ui/icons';
import { Icon, type IconProps, Label, type LabelProps, Skeleton, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import { type FC, type MouseEvent, useRef, useState } from 'react';

import { AnswerType, type TAnswer } from 'entities/question';
import { showAnswerDrawer } from 'features/Answer';
import { TEST_ID } from 'shared/constants/testId';
import BriefcaseIcon from 'shared/icons/suitcase_16.svg?react';
import PersonIcon from 'shared/icons/user_16.svg?react';
import { ReviewStatus } from 'shared/types';
import { Language } from 'shared/ui/LanguageToggler';
import { Linkify } from 'shared/ui/Linkify';

import { useTranslation } from '../../../lib';
import { AudienceLabel } from '../AudienceLabel';

import { AnswerActions } from './AnswerActions';
import { AnswerAdditionalContent } from './AnswerAdditionalContent';
import { useAnswerTypeLabel } from './useAnswerTypeLabel';
import { useAudienceLabels } from './useAudienceLabels';

import s from './AnswerItem.module.scss';

const COLLAPSED_HEIGHT = 85;
// Seconds
const ANIMATION_DURATION = 0.25;
const PRE_EXPANSION_DELAY = 0.3;

export type TAnswerItemProps = {
  answer: TAnswer;
  language: Language;
  defaultExpanded?: boolean;
};

const statusThemeMap: Record<ReviewStatus, LabelProps['theme']> = {
  [ReviewStatus.ACTUAL]: 'success',
  [ReviewStatus.NEED_REVIEW]: 'warning',
  [ReviewStatus.NOT_RELEVANT]: 'danger',
  [ReviewStatus.DRAFT]: 'normal',
};

const answerTypeIconMap = {
  [AnswerType.QuickAnswer]: Thunderbolt,
  [AnswerType.NotApplicable]: undefined,
} satisfies Record<AnswerType, IconProps['data'] | undefined>;

const answerTypeThemeMap: Record<AnswerType, LabelProps['theme']> = {
  [AnswerType.QuickAnswer]: 'utility',
  [AnswerType.NotApplicable]: 'unknown',
};

export const AnswerItem: FC<TAnswerItemProps> = (props) => {
  const { answer, language, defaultExpanded = false } = props;
  const [isExpanded, setIsExpanded] = useState(!!defaultExpanded);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [skeletonHeight, setSkeletonHeight] = useState<number | undefined>();
  const [isAdditionalContentVisible, setIsAdditionalContentVisible] = useState(defaultExpanded);
  const answerContentRef = useRef<HTMLDivElement>(null);
  const responseTemplate = (language === Language.RU ? answer.responseTemplateRu : answer.responseTemplateEn) || '';
  const answerType = answer.answerType ?? AnswerType.QuickAnswer;
  const answerTypeIcon = answerTypeIconMap[answerType];
  const { t } = useTranslation();
  const answerTypeLabel = useAnswerTypeLabel(answer);

  const toggleExpanded = (event: MouseEvent) => {
    event.stopPropagation();

    if (isExpanded) {
      setSkeletonHeight(answerContentRef.current?.offsetHeight);
      setShowSkeleton(true);
      setIsExpanded(false);
    } else {
      setShowSkeleton(true);

      setTimeout(() => {
        setShowSkeleton(false);
        setIsAdditionalContentVisible(true);
        // анимация раскрытия должна срабатывать после того, как дополнительное содержимое отрендерится для правильного расчета высоты
        requestAnimationFrame(() => setIsExpanded(true));
      }, PRE_EXPANSION_DELAY * 1000);
    }
  };

  const handleOpenDrawer = (event: MouseEvent) => {
    event.stopPropagation();
    showAnswerDrawer(answer.id);
  };

  const {
    legalEntityNames,
    subdivisionNames,
    legalEntityExtraCount,
    subdivisionExtraCount,
    legalEntityLabel,
    subdivisionLabel,
    status,
  } = useAudienceLabels(answer);

  const animatedStyles = { height: isExpanded ? 'auto' : COLLAPSED_HEIGHT };

  const answerContent = isAdditionalContentVisible ? (
    <AnswerAdditionalContent answer={answer} language={language} onOpenDrawer={handleOpenDrawer} />
  ) : (
    <Text variant={'body-1'} className={s.responseTemplate} ellipsisLines={2}>
      <Linkify onLinkClick={(event) => event.stopPropagation()}>{responseTemplate}</Linkify>
    </Text>
  );

  return (
    <div
      data-qa={TEST_ID.questionPage.answer}
      className={s.item}
      onClick={(event) => {
        if (isExpanded && event.target instanceof Node && answerContentRef.current?.contains(event.target)) {
          return;
        }

        toggleExpanded(event);
      }}
    >
      <motion.div
        className={clsx(s.content, {
          [s.expandedContent]: isExpanded,
        })}
        animate={animatedStyles}
        initial={animatedStyles}
        transition={{ ease: 'easeInOut', duration: ANIMATION_DURATION }}
        onAnimationComplete={() => {
          if (!isExpanded) {
            setIsAdditionalContentVisible(false);
            setShowSkeleton(false);
            setSkeletonHeight(undefined);
          }
        }}
      >
        <div className={s.labels}>
          <Label
            size={'xs'}
            theme={answerTypeThemeMap[answerType]}
            icon={answerTypeIcon ? <Icon data={answerTypeIcon} size={12} /> : undefined}
          >
            {answerTypeLabel}
          </Label>

          <AudienceLabel
            extraCount={legalEntityExtraCount}
            names={legalEntityNames}
            label={legalEntityLabel}
            theme={'utility'}
            icon={PersonIcon}
            testId={TEST_ID.questionPage.answerLegalEntityLabel}
          />

          <AudienceLabel
            extraCount={subdivisionExtraCount}
            names={subdivisionNames}
            label={subdivisionLabel}
            theme={'utility'}
            icon={BriefcaseIcon}
            testId={TEST_ID.questionPage.answerSubdivisionLabel}
          />

          {statusThemeMap[status] ? (
            <Label size={'xs'} theme={statusThemeMap[status]}>
              {t(status)}
            </Label>
          ) : null}
        </div>

        <div className={s.answerContent} ref={answerContentRef}>
          {showSkeleton ? (
            <div style={{ height: skeletonHeight, overflow: 'hidden' }}>
              {Array.from({ length: 20 }, (_, i) => (
                <Skeleton key={i} className={s.skeleton} />
              ))}
            </div>
          ) : (
            answerContent
          )}
        </div>
      </motion.div>

      <AnswerActions isExpanded={isExpanded} onToggleExpanded={toggleExpanded} onOpenDrawer={handleOpenDrawer} />
    </div>
  );
};
