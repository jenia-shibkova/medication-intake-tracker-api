module.exports = {
  env: {
    commonjs: true,
    es2021: true,
    node: true,
  },
  extends: [
    'airbnb-base',
    'eslint-config-prettier',
    'eslint:recommended',
    'plugin:prettier/recommended',
    'prettier',
  ],
  plugins: ['prettier'],
  parserOptions: {
    ecmaVersion: 13,
  },
  rules: {
    'prettier/prettier': [
      'error',
      {
        trailingComma: 'all',
        singleQuote: true,
        bracketSpacing: false,
        semi: true,
        arrowParens: 'always',
      },
    ],
    'arrow-parens': [2, 'always'],
    curly: 2,
    'linebreak-style': [
      'error',
      'unix',
    ],
    'no-unused-vars': [
      2,
      {
        args: 'all',
        argsIgnorePattern: '^__',
        varsIgnorePattern: '^__',
      },
    ],
    'no-use-before-define': 0,
    'object-curly-spacing': [
      2,
      'never',
    ],
    'comma-dangle': [
      'error',
      'always-multiline',
    ],
    quotes: ['error', 'single'],
    'react/jsx-props-no-spreading': 0,
    'arrow-body-style': 0,
    'max-len': ['error', {code: 150}],
  },
};
