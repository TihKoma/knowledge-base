import { Toaster } from '@gravity-ui/uikit';
import type { ToastProps, ToastTheme } from '@gravity-ui/uikit';
import { v4 as uuid } from 'uuid';

export const toaster = new Toaster();

const LOCAL_TOAST_THEMES = ['normal', 'info', 'success', 'warning', 'danger', 'utility'] as const;

type TToastArgs = Omit<ToastProps, 'theme' | 'autoHiding' | 'name'> & Partial<Pick<ToastProps, 'autoHiding' | 'name'>>;

type TToastMethod = (props: TToastArgs) => void;

const DEFAULT_AUTO_HIDING_TIME_MS = 10_000;
const TEST_AUTO_HIDING_TIME_MS = 20_000;
const SUCCESS_AUTO_HIDING_TIME_MS = 2000;

const getDefaultAutoHidingTimeMs = (theme: ToastTheme) => {
  const isTest = typeof window !== 'undefined' && window.IS_PLAYWRIGHT;

  if (isTest) {
    return TEST_AUTO_HIDING_TIME_MS;
  }

  if (theme === 'success') {
    return SUCCESS_AUTO_HIDING_TIME_MS;
  }

  return DEFAULT_AUTO_HIDING_TIME_MS;
};

const addToast = (theme: ToastTheme, props: TToastArgs) => {
  toaster.add({
    ...props,
    name: props.name ?? uuid(),
    theme,
    autoHiding: props.autoHiding === undefined ? getDefaultAutoHidingTimeMs(theme) : props.autoHiding,
  });
};

export const toast = LOCAL_TOAST_THEMES.reduce(
  (accumulator: Record<ToastTheme, TToastMethod>, theme: ToastTheme) => {
    accumulator[theme as ToastTheme] = (props) => addToast(theme as ToastTheme, props);

    return accumulator;
  },
  {} as Record<ToastTheme, TToastMethod>,
);
