import globals from "globals";
import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";


/** @type {import('eslint').Linter.Config[]} */
export default [
    {
        files: ["**/*.js"],
        languageOptions: {
            sourceType: "module",
            globals: {
                ...globals.node
            },
            ecmaVersion: "latest"
        },

        plugins: {
            "@stylistic": stylistic
        },
        rules: {
            ...js.configs.recommended.rules,
            "@stylistic/indent": ["error", 4],
            "@stylistic/semi": ["error", "always"],
            "@stylistic/comma-dangle": ["error", "never"],
            "@stylistic/comma-spacing": ["error", { "after": true }],
            "@stylistic/jsx-quotes": ["error", "prefer-double"],
            "@stylistic/quotes": ["error", "double", {
                "allowTemplateLiterals": "always"
            }],
            "eqeqeq": ["error", "always"],
            "@stylistic/object-curly-spacing": ["error", "always"],
            "@stylistic/arrow-spacing": ["error", { "before": true, "after": true }],
            "no-console": "off",
            "no-unused-vars": "off"
        }
    },
    {
        ignores: ["dist/**", "build/**"]
    }
];