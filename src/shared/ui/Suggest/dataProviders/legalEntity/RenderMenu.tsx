import { Label, Text } from '@gravity-ui/uikit';
import { useEvent } from '@yandex-infradev/shared/hooks';
import { clsx } from 'clsx';
import { type FC, memo, useEffect, useMemo, useState } from 'react';

import { useListArrowNavigation } from 'shared/hooks/useListArrowNavigation';
import CheckMarkIcon from 'shared/icons/check-mark_16.svg?react';

import { EmptyMenu, type TRenderMenuProps } from '../../components';
import { DEFAULT_VALUE } from '../../constants';

import { filterOptions, getGroupedOptions } from './helpers';
import type { TLegalEntitySuggestValue, TOption } from './types';

import s from './legalEntity.module.scss';

type TMenuItemProps = {
  item: TOption;
  index: number;
  isActive: boolean;
  isSelected: boolean;
  selectedChildren?: number;
  onChange: (key: string) => void;
};

const MenuItem = memo(function MenuItem({
  item,
  index,
  isActive,
  isSelected,
  selectedChildren,
  onChange,
}: TMenuItemProps) {
  if (item.children) {
    const isVirtualGroup = Boolean(item.isVirtualGroup);
    const isDisabled = !isSelected && !isVirtualGroup && Boolean(item.disabled);

    return (
      <div
        className={clsx(s.listItem, {
          [s.active]: isActive && !isDisabled,
          [s.disabled]: isDisabled,
        })}
        onClick={isVirtualGroup || isDisabled ? undefined : () => onChange(item.key)}
        data-idx={index}
      >
        <Text variant={'subheader-1'} color={isDisabled ? 'hint' : 'secondary'} ellipsis>
          {item.label}
        </Text>

        {!isVirtualGroup && Boolean(selectedChildren) && (
          <Label theme={'normal'} className={clsx(s.label, { [s.primaryLabel]: isSelected })}>
            {selectedChildren}
          </Label>
        )}
      </div>
    );
  }

  const isDisabled = !isSelected && Boolean(item.disabled);

  return (
    <div
      className={clsx(s.listItem, { [s.active]: isActive && !isDisabled, [s.disabled]: isDisabled })}
      onClick={isDisabled ? undefined : () => onChange(item.key)}
      data-idx={index}
    >
      <div className={clsx(s.checkMark, { [s.checked]: isSelected })}>
        <CheckMarkIcon />
      </div>

      <Text variant={'body-1'} color={isDisabled ? 'hint' : 'primary'} ellipsis>
        {item.label}
      </Text>
    </div>
  );
});

export const RenderMenu: FC<TRenderMenuProps<TLegalEntitySuggestValue>> = ({
  search,
  value = DEFAULT_VALUE,
  options,
  onChange,
}) => {
  const groupedOptions = useMemo(() => getGroupedOptions(options), [options]);
  const filteredOptions = useMemo(() => filterOptions(groupedOptions, search), [groupedOptions, search]);
  const selectedKeys = useMemo(() => new Set(value.map(({ key }) => key)), [value]);
  const selectedChildrenCounter = useMemo(() => {
    const result: Record<string, number> = {};

    groupedOptions.forEach((option) => {
      const key = option.key;

      result[key] = 0;

      if (option.isVirtualGroup) {
        return;
      }

      if (selectedKeys.has(key)) {
        result[key] = option.children?.length || 1;
      } else {
        option.children?.forEach((childOption) => {
          if (selectedKeys.has(childOption.key)) {
            result[key]!++;
          }
        });
      }
    });

    return result;
  }, [groupedOptions, selectedKeys]);

  const handleChange = useEvent((key: string) => {
    const isSelected = selectedKeys.has(key);
    const option = options.find((item) => item.key === key);

    if (!option) {
      return;
    }

    const isDisplayedSelected = isSelected || selectedKeys.has(option.parentId as string);

    if (!isDisplayedSelected && option.disabled) {
      return;
    }

    if (option.parentId) {
      const isParentSelected = selectedKeys.has(option.parentId);
      const parent = options.find((item) => item.key === option.parentId);
      const sibling = options.filter((item) => item.parentId === option.parentId && item.key !== key);

      if (isParentSelected) {
        onChange([...value.filter((item) => item.key !== option.parentId), ...sibling]);

        return;
      }

      const allSiblingSelected = sibling.every((item) => selectedKeys.has(item.key));

      if (isSelected) {
        onChange(value.filter((item) => item.key !== key));

        return;
      }

      if (allSiblingSelected) {
        onChange([...value.filter((item) => item.parentId !== option.parentId), parent!]);
      } else {
        onChange([...value, option]);
      }

      return;
    }

    const children = options.filter((item) => item.parentId === key);
    const childrenKeys = new Set(children.map(({ key }) => key));

    if (isSelected) {
      onChange(value.filter((item) => !childrenKeys.has(item.key) && item.key !== key));
    } else {
      onChange([...value.filter((item) => !childrenKeys.has(item.key) && item.key !== key), option]);
    }
  });

  const flatOptions = useMemo(
    () => filteredOptions.flatMap((item) => (item.children ? [item, ...item.children] : [item])),
    [filteredOptions],
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const { listRef } = useListArrowNavigation({
    activeIndex,
    setActiveIndex,
    items: flatOptions,
    onSelect: ({ key }) => handleChange(key),
  });

  useEffect(() => {
    setActiveIndex(0);
  }, [flatOptions.length]);

  const renderItem = (item: TOption, index: number) => {
    const isSelected = selectedKeys.has(item.key) || selectedKeys.has(item.parentId as string);

    return (
      <MenuItem
        key={item.key}
        item={item}
        index={index}
        isActive={index === activeIndex}
        isSelected={isSelected}
        selectedChildren={selectedChildrenCounter[item.key]}
        onChange={handleChange}
      />
    );
  };

  return flatOptions.length > 0 ? <div ref={listRef}>{flatOptions.map(renderItem)}</div> : <EmptyMenu />;
};
