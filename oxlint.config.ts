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
      files: ['src/components/auto-open-dialog.astro'],
      rules: {
        'unicorn/no-array-for-each': 'off',
        'unicorn/no-document-cookie': 'off',
        'unicorn/prefer-global-this': 'off',
      },
    },
    {
      files: ['src/components/group-card.astro'],
      rules: { 'unicorn/no-array-for-each': 'off' },
    },
    {
      files: ['src/components/text-editor.astro'],
      rules: { 'unicorn/prefer-dom-node-text-content': 'off' },
    },
    {
      files: ['src/pages/index.astro'],
      rules: { 'unicorn/prefer-global-this': 'off' },
    },
    {
      files: ['src/scripts/get-data.ts'],
      rules: { 'typescript/no-unsafe-type-assertion': 'off' },
    },
  ],
});
