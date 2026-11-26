import { type Locator, type Page } from '@playwright/test';

export { withHar } from './withHar';
export { usePatchedFeatureFlags } from './usePatchedFeatureFlags';
export { getStableHeight } from './getStableHeight';
export { useTestMode } from './useTestMode';

export type TExpectElementScreenshotOptions = {
  page: Page;
  element: Locator;
  name: string;
};
