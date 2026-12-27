import { astroConfig, defineConfig } from '@4mbl/lint/astro';

export default defineConfig({
  extends: [astroConfig()],
  overrides: [
    {
      files: ['src/components/text-editor.astro'],
      rules: { 'unicorn/prefer-dom-node-text-content': 'off' },
    },
  ],
});
