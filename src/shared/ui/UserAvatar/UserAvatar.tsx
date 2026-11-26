import { Avatar, type AvatarProps } from '@gravity-ui/uikit';
import { type FC } from 'react';

export type TUserAvatarProps = Omit<AvatarProps, 'imgUrl'> & {
  login: string;
};

export const getAvatarUrl = (login: string) => `//center.yandex-team.ru/api/v1/user/${login}/avatar/85.jpg`;

export const UserAvatar: FC<TUserAvatarProps> = ({ login, ...restProps }) => (
  <Avatar imgUrl={getAvatarUrl(login)} {...restProps} />
);
