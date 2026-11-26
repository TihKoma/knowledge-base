import { clsx } from 'clsx';
import { type FC } from 'react';

import logoUrl from 'static/logo.png';

import s from './Logo.module.scss';

export type TLogoProps = {
  className?: string;
  size: number;
};

export const Logo: FC<TLogoProps> = ({ className, size }) => {
  return <img alt={'logo'} className={clsx(className, s.logo)} src={logoUrl} style={{ width: size, height: size }} />;
};
