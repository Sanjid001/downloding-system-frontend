export default [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "build_output/**",
      "out/**",
      "dist/**",
      "coverage/**",
      "logs/**",
    ],
  },
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
    rules: {},
  },
]
