import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettierConfig from 'eslint-config-prettier/flat';
import playwright from 'eslint-plugin-playwright';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores([
    'dojo.lms.lite-main/',
    'playwright-report/',
    'test-results/',
    'blob-report/',
    '.auth/',
    '.playwright-cli/',
  ]),
  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  {
    files: ['tests/**/*.ts'],
    extends: [playwright.configs['flat/recommended']],
    rules: {
      'playwright/no-conditional-in-test': 'error',
      'playwright/no-element-handle': 'error',
      'playwright/no-eval': 'error',
      'playwright/no-focused-test': 'error',
      'playwright/no-networkidle': 'error',
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-raw-locators': 'error',
      // Page-object assertions are named expectXxx().
      'playwright/expect-expect': ['error', { assertFunctionPatterns: ['^expect[A-Z]'] }],
      // Tests stay high-level: no page/locators, loops or console in specs.
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ForStatement, ForOfStatement, ForInStatement, WhileStatement',
          message: 'Move loops into page objects or helpers.',
        },
        {
          selector: 'NewExpression[callee.name=/(Page|Application|Api|Controller)$/]',
          message:
            'Use the `app` / `api` fixtures instead of constructing page objects or controllers.',
        },
        {
          selector: "MemberExpression[object.name='page']",
          message: 'Use page objects instead of `page` in tests.',
        },
        {
          selector: "MemberExpression[object.name='console']",
          message: 'No console in tests; use test.step/attachments.',
        },
      ],
    },
  },
  // Last: turns off stylistic rules that Prettier owns. Formatting itself is checked by `prettier --check`.
  prettierConfig,
);
