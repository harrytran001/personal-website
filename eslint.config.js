import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

// `eslint-plugin-react-hooks` still ships its bundled configs in the legacy
// (eslintrc) shape, which ESLint 10 flat-config refuses. Register the plugin
// manually and pull the rule list out of the recommended preset.
const reactHooksRecommended = reactHooks.configs.recommended;

export default tseslint.config(
  { ignores: ['dist', 'node_modules', '.pnpm-store'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      ...reactHooksRecommended.rules,
    },
  },
  // `react-refresh` already ships a clean flat config.
  {
    files: ['**/*.{ts,tsx}'],
    ...reactRefresh.configs.vite,
  },
);
