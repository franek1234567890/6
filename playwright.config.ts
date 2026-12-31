import { defineConfig, devices } from "@playwright/test";

const existingServer = process.env.E2E_BASE_URL;
const baseURL = existingServer ?? "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests",
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    trace: "retain-on-failure",
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH },
  },
  webServer: existingServer ? undefined : {
    command: "pnpm build && pnpm start --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    timeout: 120_000,
  },
});
