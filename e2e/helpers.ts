import fs from "node:fs";
import path from "node:path";
import { expect, type Page } from "@playwright/test";

const contentRoot = path.join(process.cwd(), "content", "mirror-pages");

/** Every route the mirror serves, discovered the same way the build discovers it. */
export function listRoutes(): string[] {
  const routes: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (entry.name !== "index.html") continue;
      const relative = path.relative(contentRoot, path.dirname(fullPath)).split(path.sep).join("/");
      routes.push(relative ? `/${relative}` : "/");
    }
  };
  walk(contentRoot);
  return routes.sort();
}

export type PageAudit = {
  failed: string[];
  aborted: string[];
  remote: string[];
  consoleErrors: string[];
  pageErrors: string[];
};

/**
 * Records everything a visitor's browser would report: failed responses, cross-origin
 * requests, console errors and uncaught exceptions. Attach before the first navigation.
 */
export function auditPage(page: Page, baseURL: string): PageAudit {
  const audit: PageAudit = {
    failed: [],
    aborted: [],
    remote: [],
    consoleErrors: [],
    pageErrors: [],
  };
  const localHost = new URL(baseURL).host;
  page.on("request", (request) => {
    const url = request.url();
    if (!/^https?:/.test(url)) return;
    if (new URL(url).host !== localHost) audit.remote.push(url);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) audit.failed.push(`${response.status()} ${response.url()}`);
  });
  page.on("requestfailed", (request) => {
    // Decorative video is unloaded on purpose when it leaves the viewport; that is the only
    // benign abort.
    const reason = request.failure()?.errorText ?? "";
    if (reason !== "net::ERR_ABORTED") audit.aborted.push(`${reason} ${request.url()}`);
  });
  page.on("console", (message) => {
    if (message.type() === "error") audit.consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => audit.pageErrors.push(error.message));
  return audit;
}

export function expectClean(audit: PageAudit) {
  expect(audit.failed, "failed responses (4xx/5xx)").toEqual([]);
  expect(audit.aborted, "requests that failed for reasons other than an unload").toEqual([]);
  expect(audit.remote, "requests leaving this origin").toEqual([]);
  expect(audit.consoleErrors, "console errors").toEqual([]);
  expect(audit.pageErrors, "uncaught exceptions").toEqual([]);
}

/** Scrolls through the page so lazy images, deferred video and scroll effects all run. */
export async function sweep(page: Page) {
  const steps = await page.evaluate(() =>
    Math.min(12, Math.ceil(document.documentElement.scrollHeight / window.innerHeight)),
  );
  for (let step = 1; step <= steps; step += 1) {
    await page.evaluate((top) => window.scrollTo(0, top), step * 700);
    await page.waitForTimeout(90);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForLoadState("networkidle", { timeout: 2_000 }).catch(() => {});
}
