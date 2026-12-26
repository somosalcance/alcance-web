import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  testMatch: "**/*.e2e.ts",
  workers: 1,
  // Uses the installed Google Chrome, so there is no browser to download
  use: { channel: "chrome" },
});
