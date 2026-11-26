import { Button, Icon, Menu, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import queryString from 'query-string';
import { type FC, type HTMLAttributes, useMemo, useState } from 'react';

import { useListArrowNavigation } from 'shared/hooks/useListArrowNavigation';
import CloseIcon from 'shared/icons/close_16.svg?react';
import { $api } from 'shared/lib/axios';
import { useStaffUserData } from 'shared/lib/staffUserData';

import { getLanguage } from '../../../../lib/i18n';
import { UserAvatar } from '../../../UserAvatar';
import { DEFAULT_VALUE } from '../../constants';
import {
  type TDataProvider,
  type TFetchOptions,
  type TRenderMenuProps,
  type TRenderValuesProps,
  type TSuggestBaseValue,
} from '../../types';

import s from './staffUser.module.scss';

type TStaffUserSuggestItem = {
  id: string;
  title: string;
  login: string;
  department_name?: string;
};

type TSearchResponse = {
  people: {
    result: TStaffUserSuggestItem[];
  };
};

export type TStaffUserSuggestValue = TSuggestBaseValue & {
  login: string;
  fullName: string;
  departmentName?: string;
};

const fetchOptions: TFetchOptions<TStaffUserSuggestValue> = async (search: string, value) => {
  const usedKeys = new Set(value.map(({ key }) => key));
  const url = queryString.stringifyUrl({
    url: 'https://search.yandex-team.ru/suggest/',
    query: {
      version: 2,
      layers: 'people',
      'people.per_page': 10,
      text: search,
    },
  });

  const { data } = await $api.get<TSearchResponse>(url);

  return data.people.result
    .map((item) => ({
      key: item.id,
      label: `${item.title} @${item.login}`,
      login: item.login,
      fullName: item.title,
      departmentName: item.department_name,
    }))
    .filter(({ key }) => !usedKeys.has(key));
};

type TUserProps = {
  login: string;
  onClose: () => void;
};

const User: FC<TUserProps> = ({ login, onClose }) => {
  const { data } = useStaffUserData(login);

  return (
    <div className={s.userBadge}>
      <UserAvatar size={'xs'} login={login} className={s.avatar} />

      {data ? (
        <Text variant={'body-short'} ellipsis>
          {getLanguage() === 'ru' ? data.fullNameRu : data.fullNameEn}
        </Text>
      ) : null}

      <Text variant={'body-short'} color={'secondary'} ellipsis>
        {login}
      </Text>

      <Button size={'s'} view={'flat'} onClick={onClose}>
        <Icon data={CloseIcon} />
      </Button>
    </div>
  );
};

const RenderValues: FC<TRenderValuesProps<TStaffUserSuggestValue>> = ({ value, onChange }) => {
  return (
    <div className={s.values}>
      {value.map(({ key, login }) => (
        <User key={key} login={login} onClose={() => onChange?.(value.filter((item) => item.key !== key))} />
      ))}
    </div>
  );
};

const RenderMenu: FC<TRenderMenuProps<TStaffUserSuggestValue>> = ({ value = DEFAULT_VALUE, options, onChange }) => {
  const selectedKeys = useMemo(() => new Set(value.map(({ key }) => key)), [value]);
  const [activeIndex, setActiveIndex] = useState(0);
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

  return (
    <Menu size={'m'} ref={listRef}>
      {options.map((option, index) => {
        const { key, login, fullName } = option;

        return (
          <Menu.Item
            extraProps={{ 'data-idx': index } as HTMLAttributes<HTMLDivElement>}
            className={clsx(s.menuItem, { [s.activeMenuItem]: index === activeIndex })}
            key={key}
            onClick={() => handleSelect(option)}
            iconStart={<UserAvatar login={login} size={'xs'} />}
          >
            {`${fullName} @${login}`}
          </Menu.Item>
        );
      })}
    </Menu>
  );
};

export const staffUser: TDataProvider<TStaffUserSuggestValue> = {
  fetchOptions,
  RenderValues,
  RenderMenu,
};
