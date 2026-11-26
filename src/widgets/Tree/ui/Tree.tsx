import { Icon, Spin, Text } from '@gravity-ui/uikit';
import { useEvent } from '@yandex-infradev/shared/hooks';
import { clsx } from 'clsx';
import { memo, useEffect, useRef } from 'react';
import { Virtuoso, type VirtuosoHandle } from 'react-virtuoso';

import { useTreeStore } from 'entities/tree';
import { TEST_ID } from 'shared/constants/testId';
import ArrowRight from 'shared/icons/chewron-right_18.svg?react';

import { type TTreeItem, useTreeItemHandlers, useTreeItems } from '../model';

import s from './Tree.module.scss';

export type TTreeProps = {
  className?: string;
  onAtTopStateChange?: (atTop: boolean) => void;
  onAtBottomStateChange?: (atBottom: boolean) => void;
};

const computeItemKey = (idx: number, item: TTreeItem) => item.ui.key;

export const Tree = memo((props: TTreeProps) => {
  const { className, onAtTopStateChange, onAtBottomStateChange } = props;
  const items = useTreeItems();
  const { onItemClick, onArrowClick } = useTreeItemHandlers();
  const ref = useRef<VirtuosoHandle>(null);
  const selectedKey = useTreeStore((s) => s.selectedKey);

  useEffect(() => {
    const index = items.findIndex((item) => item.ui.key === selectedKey);

    if (index !== -1) {
      ref.current?.scrollIntoView({
        index,
        behavior: 'smooth',
      });
    }

    // хук должен вызываться только при изменении selectedKeys (игнорируя изменение items)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKey]);

  const renderItem = useEvent((idx: number, item: TTreeItem) => {
    const { data, level, isExpanded, isSelected, isLoading } = item;

    return (
      <div
        className={clsx(s.item, { [s.itemRootGap]: idx !== 0 && level === 0 })}
        title={data.nameRu}
        data-expanded={isExpanded}
        data-selected={isSelected}
        data-loading={isLoading}
        data-empty={data.isEmpty}
      >
        <div className={s.itemGap} style={{ width: `${level * 20}px` }} />
        <div
          className={clsx(s.itemContent, { [s.itemContentSelected]: isSelected })}
          onClick={(event) => onItemClick(event, item)}
        >
          <div className={s.arrowContainer} onClick={(event) => onArrowClick(event, item)}>
            {isLoading ? (
              <Spin size={'xs'} />
            ) : (
              <Icon
                qa={TEST_ID.tree.arrow}
                data={ArrowRight}
                className={clsx(s.arrow, { [s.arrowExpanded]: isExpanded, [s.arrowHidden]: data.isEmpty })}
              />
            )}
          </div>

          <Text variant={'body-1'} className={s.label} ellipsis>
            {data.nameRu}
          </Text>
        </div>
      </div>
    );
  });

  return (
    <div className={clsx(s.container, className)} data-qa={TEST_ID.tree.container}>
      <Virtuoso
        className={s.tree}
        data={items}
        itemContent={renderItem}
        computeItemKey={computeItemKey}
        overscan={50}
        ref={ref}
        atTopStateChange={onAtTopStateChange}
        atBottomStateChange={onAtBottomStateChange}
      />
    </div>
  );
});

Tree.displayName = 'Tree';
