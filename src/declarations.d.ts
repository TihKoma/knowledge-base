/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/consistent-type-definitions */
// eslint-disable-next-line @stylistic/multiline-comment-style
/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />
/// <reference types="@yandex-infradev/metrika-scripts/plugin" />

// Типизация переменных окружений, доступных через import.meta.env.{ENV_NAME}

interface ImportMetaEnv {
  readonly REACT_APP_VERSION: string;
  readonly REACT_APP_NAME: string;
  readonly REACT_CSP_NONCE: string;
  readonly REACT_APP_OAUTH_TOKEN: string;
  readonly REACT_Y_METRIKA_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  yteamApp: boolean;
  IS_PLAYWRIGHT?: boolean;
  ym?: (...args: any[]) => void;
}

declare module 'markdown-it-emoji' {
  import { type PluginWithOptions } from 'markdown-it';

  export declare const full: PluginWithOptions<any>;
}

declare module 'markdown-it-ins' {
  import { type PluginWithOptions } from 'markdown-it';

  declare const plugin: PluginWithOptions<any>;
  export default plugin;
}

declare module 'markdown-it-katex' {
  import { type PluginWithOptions } from 'markdown-it';

  declare const plugin: PluginWithOptions<any>;
  export default plugin;
}
declare module 'markdown-it-mark' {
  import { type PluginWithOptions } from 'markdown-it';

  declare const plugin: PluginWithOptions<any>;
  export default plugin;
}
declare module 'markdown-it-sub' {
  import { type PluginWithOptions } from 'markdown-it';

  declare const plugin: PluginWithOptions<any>;
  export default plugin;
}
declare module 'markdown-it-table-of-contents' {
  import { type PluginWithOptions } from 'markdown-it';

  declare const plugin: PluginWithOptions<any>;
  export default plugin;
}

declare module '*.module.scss' {
  type CSSModuleClasses = any;
}
