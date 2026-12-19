import { baseConfig, defineConfig } from '@4mbl/lint/base';

export default defineConfig({
  extends: [baseConfig()],
  overrides: [
    // Astro frontmatter and embedded scripts have different module semantics.
    {
      files: ['**/*.astro'],
      rules: {
        'eslint/no-implicit-globals': 'off',
        'import/unambiguous': 'off',
        'unicorn/filename-case': 'off',
      },
    },
    {
      files: ['src/env.d.ts'],
      rules: {
        'import/unambiguous': 'off',
        'typescript/triple-slash-reference': 'off',
      },
    },
    {
      files: ['src/types/*.ts', 'src/scripts/getData.ts'],
      rules: { 'unicorn/filename-case': 'off' },
    },
    {
      files: ['src/components/AutoOpenDialog.astro'],
      rules: {
        'unicorn/no-array-for-each': 'off',
        'unicorn/no-document-cookie': 'off',
        'unicorn/prefer-global-this': 'off',
      },
    },
    {
      files: ['src/components/GroupCard.astro'],
      rules: { 'unicorn/no-array-for-each': 'off' },
    },
    {
      files: ['src/components/TextEditor.astro'],
      rules: { 'unicorn/prefer-dom-node-text-content': 'off' },
    },
    {
      files: ['src/pages/index.astro'],
      rules: { 'unicorn/prefer-global-this': 'off' },
    },
    {
      files: ['src/scripts/getData.ts'],
      rules: { 'typescript/no-unsafe-type-assertion': 'off' },
    },
  ],
});
