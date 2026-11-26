import { Comment, File, FileQuestion, Folder } from '@gravity-ui/icons';
import { Icon, type IconData, Text } from '@gravity-ui/uikit';
import { type Variants, motion } from 'framer-motion';
import { type FC, useMemo } from 'react';

import { type TKeys, useTranslation } from '../../lib';
import { SearchEntityType, type TSearchItemV2 } from '../../model';

import { Breadcrumbs } from './Breadcrumbs';
import { highlightMatchedWords, usePreviewContent } from './lib';

import s from './SearchList.module.scss';

export type TSearchItemProps = {
  idx: number;
  item: TSearchItemV2;
  onClick: (event: { ctrlKey: boolean; metaKey: boolean }) => void;
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: (idx: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: idx * 0.025, duration: 0.25, type: 'keyframes', ease: 'easeOut' },
  }),
};

const ENTITY_TYPE_ICON: Record<SearchEntityType, IconData> = {
  [SearchEntityType.FOLDER]: Folder,
  [SearchEntityType.QUESTION]: FileQuestion,
  [SearchEntityType.ANSWER]: Comment,
} as const;

const BADGE_KEYS: Record<SearchEntityType, TKeys> = {
  [SearchEntityType.FOLDER]: 'badgeFolder',
  [SearchEntityType.QUESTION]: 'badgeQuestion',
  [SearchEntityType.ANSWER]: 'badgeAnswer',
};

export const SearchListItem: FC<TSearchItemProps> = (props) => {
  const { idx, item, onClick } = props;
  const { t } = useTranslation();

  const breadcrumbsItems = useMemo(() => item.pathItems.map(({ name }) => name), [item.pathItems]);

  const highlightedName = useMemo(
    () => highlightMatchedWords(item.name, item.matchedIn.name),
    [item.name, item.matchedIn.name],
  );

  const badgeLabel = t(BADGE_KEYS[item.type]);
  const previewContent = usePreviewContent(item);

  return (
    <motion.div
      onClick={(event) => onClick({ ctrlKey: event.ctrlKey, metaKey: event.metaKey })}
      data-idx={idx}
      className={s.item}
      custom={idx}
      initial={'hidden'}
      animate={'visible'}
      variants={itemVariants}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          onClick({ ctrlKey: event.ctrlKey, metaKey: event.metaKey });
        }
      }}
    >
      <div className={s.iconContainer}>
        <Icon data={ENTITY_TYPE_ICON[item.type] ?? File} size={16} className={s.icon} />
      </div>
      <div className={s.content}>
        <div className={s.titleGroup}>
          <Text className={s.name} variant={'body-1'} title={item.name} ellipsis>
            {highlightedName}
          </Text>

          {Boolean(badgeLabel) && (
            <>
              <Text as={'span'} color={'secondary'} className={s.dot} variant={'body-1'}>
                •
              </Text>
              <Text as={'span'} color={'secondary'} className={s.badge} variant={'body-1'}>
                {badgeLabel}
              </Text>
            </>
          )}
        </div>

        <Breadcrumbs width={824} items={breadcrumbsItems} />

        {previewContent ? (
          <Text className={s.answerPreview} variant={'body-1'} color={'secondary'} as={'span'} ellipsisLines={2}>
            {previewContent}
          </Text>
        ) : null}
      </div>
    </motion.div>
  );
};
