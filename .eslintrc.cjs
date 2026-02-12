module.exports = {
  root: true,
  env: { browser: true, es2020: true, node: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  // Frontend lint config. The backend lives in `server/` and is linted separately.
  ignorePatterns: ['dist', 'server', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react/jsx-no-target-blank': 'off',
    // This project doesn't use PropTypes (Redux + JS).
    'react/prop-types': 'off',
    // Avoid noisy warnings for assessment code; enforce with tests instead.
    'react-hooks/exhaustive-deps': 'off',
    // JSX runtime doesn't require importing React in every file.
    'no-unused-vars': ['error', { varsIgnorePattern: '^React$', argsIgnorePattern: '^_' }],
    // Common in marketing copy / UI strings.
    'react/no-unescaped-entities': 'off',
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
}
