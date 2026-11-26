import { Check, EyesLookLeft, EyesLookRight, FaceSad } from '@gravity-ui/icons';
import { Icon, Text } from '@gravity-ui/uikit';
import { useUnmount } from '@yandex-infradev/shared/hooks';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { type FC } from 'react';

import { searchLogger, useTranslation } from '../../lib';
import { AnimatedHeight } from '../AnimatedHeight';
import { SearchList, type TSearchListProps } from '../SearchList';

import { ANIMATION_TRANSITION, ICON_ANIMATION, LOADING_LABEL_KEYS, TEXT_ANIMATION } from './constants';
import { SearchState, getSearchState, useRotatingIndex } from './helpers';

import s from './AiSearchList.module.scss';

export type TAiSearchListProps = Omit<TSearchListProps, 'label'>;

const PROGRESS_ICONS = [
  <Icon data={EyesLookLeft} key={0} className={s.iconProgress} />,
  <Icon data={EyesLookRight} key={1} className={s.iconProgress} />,
];

type TStateBySearchState = Record<SearchState, { icon: React.ReactNode; label: string; iconKey: string }>;

export const AiSearchList: FC<TAiSearchListProps> = ({ isLoading, error, items, onItemClick }) => {
  const { t } = useTranslation();

  const searchState = getSearchState({ isLoading, error, items });
  const labelIndex = useRotatingIndex({
    isActive: searchState === SearchState.Loading,
    dataLength: LOADING_LABEL_KEYS.length,
  });
  const iconIndex = useRotatingIndex({
    isActive: searchState === SearchState.Loading,
    dataLength: PROGRESS_ICONS.length,
  });

  useUnmount(() => {
    searchLogger.completeAiSearch(null, items);
  });

  const { icon, label, iconKey } = (
    {
      [SearchState.Error]: {
        icon: <Icon data={FaceSad} className={s.iconError} />,
        label: t('aiSearchError'),
        iconKey: 'error',
      },
      [SearchState.Empty]: {
        icon: <Icon data={FaceSad} className={s.iconEmpty} />,
        label: t('aiSearchEmpty'),
        iconKey: 'empty',
      },
      [SearchState.Success]: {
        icon: <Icon data={Check} className={s.iconSuccess} />,
        label: t('aiSearchSuccess'),
        iconKey: 'success',
      },
      [SearchState.Loading]: {
        icon: PROGRESS_ICONS[iconIndex],
        label: t(LOADING_LABEL_KEYS[labelIndex] ?? 'aiSearchLoading1'),
        iconKey: `loading-${iconIndex}`,
      },
    } satisfies TStateBySearchState
  )[searchState];

  return (
    <div className={s.container}>
      <div className={s.aiSearchList}>
        <MotionConfig transition={ANIMATION_TRANSITION}>
          <div className={s.header}>
            <AnimatePresence mode={'wait'}>
              <motion.div
                key={iconKey}
                variants={ICON_ANIMATION}
                initial={'initial'}
                animate={'animate'}
                exit={'exit'}
                className={s.iconWrapper}
              >
                {icon}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode={'wait'}>
              <motion.div key={label} variants={TEXT_ANIMATION} initial={'initial'} animate={'animate'} exit={'exit'}>
                <Text variant={'subheader-2'}>{label}</Text>
              </motion.div>
            </AnimatePresence>
          </div>
        </MotionConfig>

        <AnimatedHeight>
          {[SearchState.Success, SearchState.Loading].includes(searchState) && (
            <SearchList
              isLoading={isLoading}
              error={error}
              items={items ?? []}
              onItemClick={onItemClick}
              skeletonCount={2}
            />
          )}
        </AnimatedHeight>
      </div>
    </div>
  );
};
