import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    testTimeout: 20000,
    // Each test file starts its own in-process Postgres (PGlite); that can take a while when files run in parallel.
    hookTimeout: 60000,
    env: {
      AHUN_ALLOW_PRIVATE_FETCH: "1",
      AHUN_DB_PATH: ":memory:",
      AHUN_DATABASE_URL: "memory://",
      TZ: "UTC",
    },
  },
});
