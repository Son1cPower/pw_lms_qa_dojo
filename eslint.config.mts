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
    'app/petstore/schemas/openapi.d.ts',
    'sandbox/',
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
    files: ['tests/**/*.spec.ts'],
    extends: [playwright.configs['flat/recommended']],
    rules: {
      'playwright/no-conditional-in-test': 'error',
      'playwright/no-element-handle': 'error',
      'playwright/no-eval': 'error',
      'playwright/no-focused-test': 'error',
      'playwright/no-networkidle': 'error',
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-raw-locators': 'error',
      'playwright/expect-expect': 'error',
      // Locators come from page objects; no console in specs. Loops are allowed only outside test bodies
      // (data-driven `for (const testCase of cases) test(...)`).
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "CallExpression:matches([callee.name='test'], [callee.object.name='test'][callee.property.name=/^(step|beforeEach|afterEach|beforeAll|afterAll|fixme|skip|fail|slow|only)$/]) :matches(ForStatement, ForOfStatement, ForInStatement, WhileStatement, DoWhileStatement)",
          message:
            'No loops inside a test; for data-driven tests loop over cases outside: for (const testCase of cases) test(...).',
        },
        {
          selector: 'NewExpression[callee.name=/(Page|Application|Api|Controller|Services?)$/]',
          message:
            'Use the `app` / `api` / `services` fixtures instead of constructing page objects, controllers or services.',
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
