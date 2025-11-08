// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint-config/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    rules: {
      'react/react-in-jsx-scope': 'error',
    },
  },
]);