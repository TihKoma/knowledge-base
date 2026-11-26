import defaultPlugins from '@diplodoc/transform/lib/plugins';
import checkbox from '@diplodoc/transform/lib/plugins/checkbox';
import { defaultOptions as defaultSanitizeOptions } from '@diplodoc/transform/lib/sanitize';
import type { SanitizeOptions } from '@diplodoc/transform/lib/sanitize';
import type { OptionsType } from '@diplodoc/transform/lib/typings';
import { magiclinks } from '@yandex-data-ui/yfm-intranet-plugins';
import ins from 'markdown-it-ins';

const defaultSchemesByTag = (defaultSanitizeOptions as Record<string, unknown>).allowedSchemesByTag as
  | Record<string, string[]>
  | undefined;

export const DEFAULT_TRANSFORM_OPTIONS: OptionsType = {
  plugins: [...defaultPlugins, ins, magiclinks, checkbox],
  allowHTML: false,
  disableLiquid: true,
  linkify: true,
  linkifyTlds: 'cloud',
  leftDelimiter: '§',
  linkAttrs: [['class', 'yfm__magiclink']],
  includeLevel: [1, 2, 3, 4, 5],
  containerClass: 'yfm__toc',
  sanitizeOptions: {
    ...defaultSanitizeOptions,
    allowedSchemesByTag: {
      ...defaultSchemesByTag,
      img: [...(defaultSchemesByTag?.img ?? []), 'http', 'https', 'data'],
    },
  } as SanitizeOptions,
};
