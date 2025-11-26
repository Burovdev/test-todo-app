/** @type {import('eslint').Linter.Config[]} */
module.exports = [
  {
    ignores: ['dist', '*.d.ts', 'node_modules'],
    files: ['src/**/*.ts'],
    languageOptions: {
      parser: require('@typescript-eslint/parser'),
      parserOptions: {
        project: require.resolve('./tsconfig.json'),
        tsconfigRootDir: __dirname,
      },
    },
    plugins: {
      prettier: require('eslint-plugin-prettier'),
      import: require('eslint-plugin-import'),
      'simple-import-sort': require('eslint-plugin-simple-import-sort'),
      'unused-imports': require('eslint-plugin-unused-imports'),
      '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
    },

    rules: {
      'prettier/prettier': ['error', { endOfLine: 'auto' }],

      'no-console': 'off',
      curly: 'error',
      'brace-style': ['error', '1tbs', { allowSingleLine: false }],
      'no-constant-condition': ['error', { checkLoops: false }],
      'object-shorthand': 'error',
      'no-unsafe-finally': 'off',

      'import/first': 'error',
      'import/newline-after-import': 'error',
      'import/no-duplicates': 'error',

      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',

      'unused-imports/no-unused-imports': 'error',

      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { varsIgnorePattern: '^_', argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-empty-interface': 'off',
      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/no-floating-promises': 'error',
      '@/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: 'return' },
        { blankLine: 'always', prev: 'block-like', next: '*' },
        { blankLine: 'always', prev: '*', next: 'block-like' },
      ],
      '@typescript-eslint/require-await': 'error',
      '@typescript-eslint/return-await': ['error', 'always'],
    },
  },
];
