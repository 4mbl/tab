import { astroConfig, defineConfig } from '@4mbl/lint/astro';

export default defineConfig({
  extends: [astroConfig()],
  overrides: [
    {
      files: ['src/components/auto-open-dialog.astro'],
      rules: { 'unicorn/no-document-cookie': 'off' },
    },
    {
      files: ['src/components/text-editor.astro'],
      rules: { 'unicorn/prefer-dom-node-text-content': 'off' },
    },
    {
      files: ['src/scripts/get-data.ts'],
      rules: { 'typescript/no-unsafe-type-assertion': 'off' },
    },
  ],
});
