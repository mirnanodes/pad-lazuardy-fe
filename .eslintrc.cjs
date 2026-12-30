module.exports = {
  root: true,
  env: { browser: true, es2022: true, node: true },
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  extends: ["eslint:recommended", "plugin:vue/vue3-essential"],
  ignorePatterns: ["dist"],
  rules: {
    "no-console": "error",
    "no-alert": "error",
    "vue/multi-word-component-names": "off",
    "vue/no-mutating-props": ["error", { shallowOnly: true }],
    "vue/no-undef-properties": "error",
    "vue/no-undef-components": ["error", { ignorePatterns: ["RouterLink", "RouterView"] }],
    "vue/no-unused-refs": "error",
    "no-unused-vars": ["error", { ignoreRestSiblings: true }],
  },
};
