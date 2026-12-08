import { createRequire } from "node:module";
import { defineConfig } from "vite";

const require = createRequire(import.meta.url);
export default defineConfig({
  resolve: { alias: [{ find: /^punycode$/, replacement: require.resolve("punycode/") }] },
  build: { outDir: "build" },
});
