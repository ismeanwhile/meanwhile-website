import { defineConfig } from "@playwright/test";

const port = Number(process.env.PORT ?? "4400");
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid test PORT");
const baseURL = `http://127.0.0.1:${port}`;
const ci = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: ci,
  // The mirrored pages are heavy (thousands of elements, animation runtime), so keep the
  // parallelism low: more workers only makes every page slower and trips timeouts.
  workers: 2,
  retries: ci ? 2 : 0,
  timeout: 90_000,
  expect: { timeout: 5_000 },
  reporter: ci ? [["github"], ["list"]] : [["list"]],
  use: { baseURL, trace: "retain-on-failure" },
  // Tests run against a production build: run `npm run build` first.
  webServer: {
    command: `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p ${port}`,
    url: baseURL,
    reuseExistingServer: !ci,
    timeout: 60_000,
  },
  projects: [
    { name: "desktop", use: { browserName: "chromium", viewport: { width: 1280, height: 800 } } },
    {
      name: "mobile",
      use: {
        browserName: "chromium",
        viewport: { width: 375, height: 812 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
      },
    },
    // The middle breakpoint and the other engines get the key routes only, to keep CI quick.
    {
      name: "tablet",
      use: { browserName: "chromium", viewport: { width: 810, height: 1024 }, hasTouch: true },
      testMatch: /smoke\.spec/,
    },
    {
      name: "firefox",
      use: { browserName: "firefox", viewport: { width: 1280, height: 800 } },
      testMatch: /smoke\.spec/,
    },
    {
      name: "webkit",
      use: { browserName: "webkit", viewport: { width: 1280, height: 800 } },
      testMatch: /smoke\.spec/,
    },
  ],
});
