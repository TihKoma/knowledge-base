import { type Page, type Route } from '@playwright/test';

import { type FeatureFlag, type TGetUserResponse } from 'entities/user/api';

type TFeatureFlagsPatches = Partial<Record<FeatureFlag, boolean>>;

type TUsePatchedFeatureFlagsOptions = {
  page: Page;
  patches: TFeatureFlagsPatches;
};

export const usePatchedFeatureFlags = async ({ page, patches }: TUsePatchedFeatureFlagsOptions): Promise<void> => {
  await page.route('**/back/v1/users/myself/', async (route: Route) => {
    const response = await route.fetch();
    const body = (await response.json()) as TGetUserResponse;

    const patchedFlagNames = new Set(Object.keys(patches));

    const patchedFeatureFlags = body.featureFlags.map((flag) => {
      if (patchedFlagNames.has(flag.name)) {
        patchedFlagNames.delete(flag.name);

        return {
          ...flag,
          state: patches[flag.name]!,
        };
      }

      return flag;
    });

    patchedFlagNames.forEach((flagName) => {
      patchedFeatureFlags.push({
        name: flagName as FeatureFlag,
        state: patches[flagName as FeatureFlag]!,
      });
    });

    await route.fulfill({
      response,
      json: {
        ...body,
        featureFlags: patchedFeatureFlags,
      },
    });
  });
};
