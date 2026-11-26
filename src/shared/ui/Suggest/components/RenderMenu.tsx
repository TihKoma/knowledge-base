import { Icon, Menu, Spin, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type HTMLAttributes, useEffect, useMemo, useRef, useState } from 'react';

import { useListArrowNavigation } from 'shared/hooks/useListArrowNavigation';
import CheckMarkIcon from 'shared/icons/check-mark_16.svg?react';

import { DEFAULT_VALUE } from '../constants';
import { type TPaginationInfo, type TSuggestBaseValue } from '../types';

import s from '../Suggest.module.scss';

export type TRenderMenuProps<T> = {
  options: T[];
  value?: T[];
  onChange: (value: T[]) => void;
  search: string;
  pagination?: TPaginationInfo | null;
  getNextPage?: () => void;
};

export const DefaultRenderMenu = <T extends TSuggestBaseValue>(props: TRenderMenuProps<T>) => {
  const { options, value = DEFAULT_VALUE, onChange, pagination, getNextPage } = props;
  const selectedKeys = useMemo(() => new Set(value.map(({ key }) => key)), [value]);
  const [activeIndex, setActiveIndex] = useState(0);
  const handleSelect = (item: T) => {
    const isSelected = selectedKeys.has(item.key);
    const isDisabled = !isSelected && Boolean(item.disabled);

    if (isDisabled) {
      return;
    }

    onChange(isSelected ? value.filter(({ key }) => item.key !== key) : [...value, item]);
  };
  const { listRef } = useListArrowNavigation({
    activeIndex,
    setActiveIndex,
    items: options,
    onSelect: handleSelect,
  });
  const spinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spin = spinRef.current;

    if (!spin) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          getNextPage?.();
        }
      });
    });

    observer.observe(spin);

    return () => {
      observer.unobserve(spin);
    };
  }, [getNextPage]);

  return (
    <Menu size={'m'} ref={listRef} className={s.menu}>
      {options.map((option, index) => {
        const { disabled, key, label } = option;
        const isSelected = selectedKeys.has(key);
        const isDisabled = !isSelected && Boolean(disabled);

        return (
          <Menu.Item
            extraProps={{ 'data-idx': index } as HTMLAttributes<HTMLDivElement>}
            className={clsx(s.menuItem, {
              [s.activeMenuItem]: index === activeIndex && !isDisabled,
              [s.disabledMenuItem]: isDisabled,
            })}
            key={key}
            disabled={isDisabled}
            onClick={() => handleSelect(option)}
            iconStart={<Icon data={CheckMarkIcon} className={clsx({ [s.notActiveCheckmark]: !isSelected })} />}
          >
            {isDisabled ? (
              <Text variant={'body-1'} color={'hint'} ellipsis>
                {label}
              </Text>
            ) : (
              label
            )}
          </Menu.Item>
        );
      })}
      {pagination && pagination.page < pagination.pages ? (
        <div className={s.spinContainer} ref={spinRef}>
          <Spin size={'xs'} />
        </div>
      ) : null}
    </Menu>
  );
};
