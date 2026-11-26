import { Icon, Spin, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useEffect, useMemo, useRef, useState } from 'react';

import { useListArrowNavigation } from 'shared/hooks/useListArrowNavigation';
import CheckMarkIcon from 'shared/icons/check-mark_16.svg?react';
import { DEFAULT_VALUE, type TRenderMenuProps } from 'shared/ui/Suggest/@x/SuggestPopup';
import { UserAvatar } from 'shared/ui/UserAvatar';

import { type TStaffUserSuggestValue } from './types';

import s from './StaffUserRenderMenu.module.scss';

export const StaffUserRenderMenu: FC<TRenderMenuProps<TStaffUserSuggestValue>> = ({
  value = DEFAULT_VALUE,
  options,
  onChange,
  pagination,
  getNextPage,
}) => {
  const selectedKeys = useMemo(() => new Set(value.map(({ key }) => key)), [value]);
  const [activeIndex, setActiveIndex] = useState(0);
  const spinRef = useRef<HTMLDivElement>(null);

  const handleSelect = (item: TStaffUserSuggestValue) => {
    const isSelected = selectedKeys.has(item.key);

    onChange(isSelected ? value.filter(({ key }) => item.key !== key) : [...value, item]);
  };

  const { listRef } = useListArrowNavigation({
    activeIndex,
    setActiveIndex,
    items: options,
    onSelect: handleSelect,
  });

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

  // isearch иногда выдает при пагинации дубликаты, фильтруем их
  const filteredOptions = useMemo(() => {
    const usedKeys = new Set<string>([]);

    return options.filter((option) => {
      if (usedKeys.has(option.key)) {
        return false;
      }

      usedKeys.add(option.key);

      return true;
    });
  }, [options]);

  return (
    <div ref={listRef} className={s.list}>
      {filteredOptions.map((option, index) => {
        const { key, login, fullName, departmentName } = option;
        const isSelected = selectedKeys.has(key);

        return (
          <div
            key={key}
            data-idx={index}
            className={clsx(s.listItem, {
              [s.active]: index === activeIndex,
            })}
            onClick={() => handleSelect(option)}
          >
            <UserAvatar login={login} size={'l'} className={s.avatar} />

            <div className={s.userInfo}>
              <Text variant={'body-1'} ellipsis>
                {`${fullName}, ${login}@`}
              </Text>
              {departmentName ? (
                <Text variant={'body-1'} color={'secondary'} ellipsis>
                  {departmentName}
                </Text>
              ) : null}
            </div>

            <div className={clsx(s.checkMark, { [s.checked]: isSelected })}>
              <Icon data={CheckMarkIcon} size={16} />
            </div>
          </div>
        );
      })}
      {pagination && pagination.page < pagination.pages ? (
        <div className={s.spinContainer} ref={spinRef}>
          <Spin size={'xs'} />
        </div>
      ) : null}
    </div>
  );
};
