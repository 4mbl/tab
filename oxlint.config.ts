import { astroConfig, defineConfig } from '@4mbl/lint/astro';

export default defineConfig({
  extends: [astroConfig()],
  overrides: [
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
