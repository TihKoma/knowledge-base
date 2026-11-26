import { defineConfig, devices } from '@playwright/test';

import { IS_CODEGEN, MODE, OAUTH_TOKEN, WEB_SERVER_URL } from './tests/constants';


export default defineConfig({
  testDir: 'tests',
  snapshotPathTemplate:
    '{testDir}/__screenshots__/{platform}/{testFileName}/{arg}/{projectName}{ext}',
  outputDir: 'test-reports/report',
  testMatch: IS_CODEGEN ? 'codegen.ts' : '*.test.{ts,tsx}',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 8,
  reporter: [
    ['line'],
    ['html', { open: 'never', outputFolder: 'test-reports/html-report' }],
    ['json', { open: 'never', outputFile: 'test-reports/json-report/index.json' }],
    [
      'html-reporter/playwright',
      {
        path: 'test-reports/html-reporter',
        staticImageAccepter: {
          enabled: true,
          repositoryUrl:
            'https://example.com/org/knowledge-base',
          serviceUrl: 'https://example.com/api/v1/update-reference',
          axiosRequestOptions: { withCredentials: true },
        },
      },
    ],
  ],
  timeout: 60_000,
  use: {
    testIdAttribute: 'data-qa',
    baseURL: WEB_SERVER_URL,
    trace: 'retain-on-failure',
    headless: true,
    screenshot: 'only-on-failure',
    acceptDownloads: true,
    ignoreHTTPSErrors: true,
    deviceScaleFactor: 1,
    launchOptions: { args: ['--disable-web-security'] },
    extraHTTPHeaders: { Authorization: `OAuth ${OAUTH_TOKEN}` },
    timezoneId: 'Europe/Moscow',
  },
  projects: [
    {
      name: 'Desktop FHD',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 } },
    },
    {
      name: 'Desktop HD',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 1024 } },
    },
  ],
  expect: {
    toHaveScreenshot: {
      caret: 'hide',
      animations: 'disabled',
    },
    timeout: 30_000,
  },
  webServer: {
    command: `npm run test-server -- --mode=${MODE === 'test' ? 'test' : 'development'}`,
    url: WEB_SERVER_URL,
    ignoreHTTPSErrors: true,
    reuseExistingServer: true,
  },
});

