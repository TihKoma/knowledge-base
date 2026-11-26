import { Button, Icon, Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import CloseIcon from 'shared/icons/close_16.svg?react';
import { getLanguage } from 'shared/lib/i18n';
import { useStaffUserData } from 'shared/lib/staffUserData';
import { type TRenderValuesProps } from 'shared/ui/Suggest/@x/SuggestPopup';
import { UserAvatar } from 'shared/ui/UserAvatar';

import { type TStaffUserSuggestValue } from './types';

import s from './StaffUserRenderValues.module.scss';

type TUserProps = {
  login: string;
  onClose: () => void;
};

const User: FC<TUserProps> = ({ login, onClose }) => {
  const { data } = useStaffUserData(login);

  return (
    <div className={s.userBadge}>
      <UserAvatar size={'2xs'} login={login} className={s.avatar} />

      {data ? (
        <Text variant={'body-short'} ellipsis>
          {getLanguage() === 'ru' ? data.fullNameRu : data.fullNameEn}
        </Text>
      ) : null}

      <Text variant={'body-short'} color={'secondary'} ellipsis>
        {login}
      </Text>

      <Button size={'xs'} view={'flat-secondary'} onClick={onClose}>
        <Icon data={CloseIcon} size={12} />
      </Button>
    </div>
  );
};

export const StaffUserRenderValues: FC<TRenderValuesProps<TStaffUserSuggestValue>> = ({ value, onChange }) => {
  return (
    <div className={s.values}>
      {value.map(({ key, login }) => (
        <User key={key} login={login} onClose={() => onChange?.(value.filter((item) => item.key !== key))} />
      ))}
    </div>
  );
};
