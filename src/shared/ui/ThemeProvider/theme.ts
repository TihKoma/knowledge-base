import { LocalStorageService } from '@yandex-infradev/shared/LocalStorageService';

import { APP_NAME } from 'shared/constants/environment';

export enum Theme {
  Light = 'light',
  Dark = 'dark',
  System = 'system',
}

export enum ThemeContrast {
  Default = 'default',
  High = 'high',
}

export const getThemeName = (themeType: Exclude<Theme, Theme.System>, isHcEnabled: boolean) => {
  return isHcEnabled ? `${themeType}-hc` : themeType;
};

export const getThemePropsForProvider = (themeMain: Theme, themeContrast: ThemeContrast) => {
  const isHcEnabled = themeContrast === ThemeContrast.High;

  return {
    theme: themeMain === Theme.System ? themeMain : getThemeName(themeMain, isHcEnabled),
    systemLightTheme: getThemeName(Theme.Light, isHcEnabled),
    systemDarkTheme: getThemeName(Theme.Dark, isHcEnabled),
  };
};

type TThemeState = {
  theme: Theme;
  contrast: ThemeContrast;
};

const INITIAL_THEME: Theme = Theme.System;
const INITIAL_CONTRAST: ThemeContrast = ThemeContrast.Default;

const themeStore = new LocalStorageService<TThemeState>({
  version: 2,
  appName: APP_NAME,
  id: 'themeStore',
  initialState: { theme: Theme.System, contrast: ThemeContrast.Default },
});

export const useTheme = () => {
  const { theme = INITIAL_THEME, contrast = INITIAL_CONTRAST } = themeStore.useWatch();

  return { theme, contrast };
};

export const setTheme = (theme: Theme) => {
  themeStore.save((state) => {
    state.theme = theme;
  });
};

export const setThemeContrast = (contrast: ThemeContrast) => {
  themeStore.save((state) => {
    state.contrast = contrast;
  });
};
