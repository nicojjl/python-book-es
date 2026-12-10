import { defineConfig } from "@playwright/test";

const port = 8765;
const baseURL = "http://127.0.0.1:" + port;

export default defineConfig({
  testDir: "./tools/browser",
  timeout: 90_000,
  retries: process.env.CI ? 1 : 0,
  expect: { timeout: 10_000 },
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "playwright-report" }],
  ],
  use: {
    baseURL,
    browserName: "chromium",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "npm start -- " + port,
    url: baseURL,
  },
});
