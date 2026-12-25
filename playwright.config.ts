import { defineConfig } from "@playwright/test";
const external = process.env["TEST_URL"];
const executablePath = process.env["CHROME_PATH"];
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  timeout: 40000,
  use: {
    baseURL: external || "http://127.0.0.1:4173",
    reducedMotion: "reduce",
    launchOptions: executablePath ? { executablePath } : {},
  },
  ...(external
    ? {}
    : {
        webServer: {
          command: "npm start",
          env: { PORT: "4173" },
          url: "http://127.0.0.1:4173",
        },
      }),
});
