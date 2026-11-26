import baseConfig from '@yandex-infradev/linter/stylelint-config';

export default {
  ...baseConfig,
  rules: {
    ...baseConfig.rules,
    'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global', 'export', 'local'] }],
  },
};
