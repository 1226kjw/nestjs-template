module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: ['./tsconfig.eslint.json'],
    tsconfigRootDir: __dirname,
  },
  plugins: ['@typescript-eslint', 'prettier'],
  extends: [
    'airbnb', // Airbnb base
    'airbnb-typescript', // + TypeScript rules
    'plugin:prettier/recommended', // + Prettier
  ],
  rules: {
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'prettier/prettier': 'error',
    'no-console': 'warn', // Allow console statements
    'class-methods-use-this': 'off', // Allow class methods without 'this'
    'import/prefer-default-export': 'off',
  },
};
