import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["./src/index.ts"],
  format: ["esm", "iife"],
  dts: true,
  bundle: true,
  clean: true,
  minify: true, // Útil para producción
  sourcemap: true,
  treeshake: true,
  tsconfig: "./tsconfig.json",
  outExtension({ format }) {
    return {
      js: format === "iife" ? ".browser.mjs" : ".mjs",
    };
  },
});
