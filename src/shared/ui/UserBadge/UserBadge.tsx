import { Link, Text, User, type UserProps } from '@gravity-ui/uikit';
import { clsx } from 'clsx';

import { getLanguage } from '../../lib/i18n';
import { useStaffUserData } from '../../lib/staffUserData';
import { getAvatarUrl } from '../UserAvatar';

import s from './UserBadge.module.scss';

export type TUserBadgeProps = {
  login: string;
  size?: UserProps['size'];
  className?: string;
};

export const UserBadge = ({ login, size, className }: TUserBadgeProps) => {
  const { data } = useStaffUserData(login);

  const lang = getLanguage();
  let fullName = login;

  if (data) {
    fullName = lang === 'ru' ? data.fullNameRu : data.fullNameEn;
  }

  return (
    <Link
      className={clsx(s.container, className)}
      href={`https://staff.yandex-team.ru/${login}`}
      target={'_blank'}
      rel={'noreferrer'}
    >
      <User
        avatar={{ imgUrl: getAvatarUrl(login), alt: login }}
        name={
          <Text variant={'body-short'}>
            {fullName} {fullName === login ? '' : <Text color={'secondary'}>{login}@</Text>}
          </Text>
        }
        size={size}
      />
    </Link>
  );
};
