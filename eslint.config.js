import config from '@yandex-infradev/linter/eslint-config';

export default [
  ...config,
  {
    files: ['tests/**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parserOptions: {
        project: ['./tests/tsconfig.json'],
      },
    },
  },
  {
    rules: {
      'sonarjs/no-selector-parameter': 'off',
      'sonarjs/redundant-type-aliases': 'off',
      'arrow-body-style': 'off',
      '@typescript-eslint/no-shadow': 'off',
      'sonarjs/no-nested-functions': 'off',
      'unicorn/prefer-structured-clone': 'off',
      'sonarjs/pseudo-random': 'off',
      'sonarjs/function-return-type': 'off',
      'unicorn/consistent-function-scoping': 'off',
      'unicorn/prevent-abbreviations': 'off',
      'camelcase': 'off',
      'unicorn/prefer-global-this': 'off',
      '@typescript-eslint/no-empty-function': 'off',
      'sonarjs/different-types-comparison': 'off',
      'unicorn/no-useless-switch-case': 'off',
      'unicorn/prefer-ternary': 'off',
      'sonarjs/todo-tag': 'off',
      'import/namespace': 'off'
    },
  },
]
