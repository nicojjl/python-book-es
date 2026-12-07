import { defineConfig } from "@playwright/test";

const port = 8765;
const baseURL = "http://127.0.0.1:" + port;

export default defineConfig({
  testDir: "./tools/browser",
  timeout: 90_000,
  expect: { timeout: 10_000 },
  use: { baseURL, browserName: "chromium" },
  webServer: {
    command: "npm start -- " + port,
    url: baseURL,
  },
});
