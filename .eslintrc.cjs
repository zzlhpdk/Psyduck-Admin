module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'plugin:vue/vue3-essential', // Vue 3 基础规则
    'eslint:recommended', // ESLint 推荐规则
    '@vue/eslint-config-typescript', // Vue + TS 适配
    '@vue/eslint-config-prettier', // 禁用 ESLint 中与 Prettier 冲突的规则
    'plugin:prettier/recommended', // 整合 Prettier 到 ESLint
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    parser: '@typescript-eslint/parser',
    sourceType: 'module',
  },
  plugins: ['vue', '@typescript-eslint'],
  rules: {
    // 自定义规则（根据团队需求调整）
    'vue/multi-word-component-names': 'off', // 关闭 Vue 组件名必须多单词的规则
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off', // 生产环境禁止 console
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off', // 生产环境禁止 debugger
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }], // 未使用变量警告（忽略下划线开头的参数）
    'prettier/prettier': 'warn', // Prettier 格式错误警告
  },
};