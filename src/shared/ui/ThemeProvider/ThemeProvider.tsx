import { ThemeProvider as GravityThemeProvider } from '@gravity-ui/uikit';
import { type FC, type PropsWithChildren } from 'react';

import { getThemePropsForProvider, useTheme } from './theme';

export const ThemeProvider: FC<PropsWithChildren> = ({ children }) => {
  const { theme, contrast } = useTheme();

  return <GravityThemeProvider {...getThemePropsForProvider(theme, contrast)}>{children}</GravityThemeProvider>;
};
