import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  // Skip generated files: Next's build output (.next, out, build) and its
  // auto-generated type declarations (next-env.d.ts)
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
