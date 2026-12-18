import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";

const config = [
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    ignores: [".next/**", "node_modules/**", "out/**", "next-env.d.ts", "src/assets/world-equirect-svg.ts"],
  },
  {
    rules: {
      // Kept as plain <img> to match the original layout exactly.
      "@next/next/no-img-element": "off",
      // Plain apostrophes/quotes in copy are fine in React; purely stylistic.
      "react/no-unescaped-entities": "off",
      // Advisory React-Compiler rules; the original components use these patterns intentionally.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/purity": "warn",
    },
  },
];

export default config;
