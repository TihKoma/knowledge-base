import path from 'node:path';
import { createHmac } from 'node:crypto';
import autoprefixer from 'autoprefixer';

import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { checker } from 'vite-plugin-checker';
import svgr from 'vite-plugin-svgr';
import { vitePluginMetrika } from '@yandex-infradev/metrika-scripts/plugin';
import { bundleStatsPlugin } from '@yandex-infradev/bundle-size/plugin';
import { csp, mergePolicies, YMetricaCSP } from '@yandex-infradev/vite-plugin-csp';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const appName = env.REACT_APP_NAME;
  const appVersion = env.REACT_APP_VERSION;
  const isBundleStatsMode = Boolean(env.BUNDLE_STATS_MODE);

  const getBasePath = () => {
    if (mode !== 'production') {
      return undefined;
    }

    if (env.REACT_APP_DEPLOY_FROM_BRANCH) {
      return `//cdn.example.com/test/${env.REACT_APP_DEPLOY_FROM_BRANCH}`;
    }

    return `//cdn.example.com/${createHmac('sha256', appName).update(appName).digest('hex')}/${appVersion}`;
  };

  return {
    plugins: [
      vitePluginMetrika({
        appName,
        appVersion,
        mode,
        rumCounter: {},
        errorCounter: {
          project: appName,
        },
        metrika: {
          id: env.REACT_Y_METRIKA_ID,
          settings: {
            clickmap: true,
            trackLinks: true,
            accurateTrackBounce: true,
            webvisor: true,
          },
        },
      }),
      react(),
      svgr(),
      checker({
        enableBuild: false,
        overlay: {
          initialIsOpen: false,
          position: 'br',
        },
        terminal: true,
        typescript: true,
        eslint: {
          lintCommand: 'eslint "./src/**/*.{ts,tsx}"',
          useFlatConfig: true,
        },
        stylelint: {
          lintCommand: 'stylelint "./src/**/*.{css,scss}"',
        },
      }),
      bundleStatsPlugin,
      csp({
        algorithm: 'sha256',
        policy: mergePolicies(
          {
            'default-src': ["'self'", 'yastatic.net'],
            'script-src': ["'self'", "'strict-dynamic'"],
            'style-src': ["'self'", 'yastatic.net', "'unsafe-inline'"],
            'img-src': ["'self'", 'kb.local.example.com:3000', 'yastatic.net', 'data:', 'blob:', '*.example.com', '*.s3.mdst.yandex.net', '*.s3.mds.yandex.net', '*.s3-private.mds.yandex.net', '*.s3-staff.mds.yandex.net'],
            'connect-src': ["'self'", 'yandex.ru', '*.example.com', 'yastatic.net'],
            'frame-src': ["'self'", 'forms.example.com', 'forms.yandex.ru'],
          },
          YMetricaCSP,
        ),
        nginxConfigPath: path.resolve(__dirname, 'nginx', 'csp_nginx.conf'),
      }),
    ],
    css: {
      modules: {
        localsConvention: 'camelCase',
        generateScopedName:
          mode === 'production' ? '[local]--[hash:base64:10]' : '[path][name]__[local]--[hash:base64:10]',
      },
      preprocessorOptions: {
        scss: {
          loadPaths: ['./'],
        },
      },
      postcss: {
        plugins: [autoprefixer()],
      },
    },
    build: {
      outDir: 'build',
      assetsDir: 'static',
      /** По умолчанию Vite вставляет импортируемые модули (svg картинки) инлайн,
       * если их размер меньше 4KiB, но такое поведение не разрешено по CSP у нас,
       * установка assetsInlineLimit в 0 отключает это поведение */
      assetsInlineLimit: 0,
      rolldownOptions: {
        output: {
          entryFileNames: isBundleStatsMode ? '[name].js' : '[name]-[hash].js',
          chunkFileNames: isBundleStatsMode ? '[name].js' : '[name]-[hash].js',
          assetFileNames: isBundleStatsMode ? '[name].[ext]' : '[name]-[hash].[ext]',
        },
      },
      minify: 'oxc',
    },
    base: getBasePath(),
    resolve: {
      tsconfigPaths: true,
      alias: { '@static': path.resolve(__dirname, './src/static') },
    },
    server: {
      port: 3000,
      host: env.CONFIG_HOST,
      https: {
        key: env.CONFIG_SSL_KEY_FILE,
        cert: env.CONFIG_SSL_CRT_FILE,
      },
      proxy: {
        '/back': {
          target: env.CONFIG_API_PROXY_URL,
          secure: false,
          changeOrigin: true,
          headers: {},
        },
        '/s3-bz': {
          target: env.CONFIG_API_PROXY_URL,
          changeOrigin: true,
          secure: false,
        },
      },
    },
    preview: {
      port: 3000,
      host: mode === 'test' ? '127.0.0.1' : env.CONFIG_HOST,
      https:
        mode === 'test'
          ? false
          : Boolean(env.CONFIG_SSL_KEY_FILE && env.CONFIG_SSL_CRT_FILE) && {
          key: env.CONFIG_SSL_KEY_FILE,
          cert: env.CONFIG_SSL_CRT_FILE,
        },
      proxy: {
        '/back': env.CONFIG_API_PROXY_URL ? {
          target: env.CONFIG_API_PROXY_URL,
          changeOrigin: true,
          secure: false,
        } : undefined,
        '/s3-bz': env.CONFIG_API_PROXY_URL ? {
          target: env.CONFIG_API_PROXY_URL,
          changeOrigin: true,
          secure: false,
        } : undefined,
      },
    },
    envPrefix: 'REACT',
  };
});
