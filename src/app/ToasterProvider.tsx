import { ToasterProvider as Component } from '@gravity-ui/uikit';
import { type FC, type PropsWithChildren } from 'react';

import { toaster } from 'shared/lib/toaster';

export const ToasterProvider: FC<PropsWithChildren> = ({ children }) => {
  return <Component toaster={toaster}>{children}</Component>;
};
