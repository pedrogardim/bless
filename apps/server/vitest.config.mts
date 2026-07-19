import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["modules/**/*.spec.ts"],
    hookTimeout: 30_000,
    pool: "forks",
    fileParallelism: false,
  },
});
