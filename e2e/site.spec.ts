import { expect, test, type Page } from "@playwright/test";
import { siteUrl } from "../lib/site";
import { auditPage, expectClean, listRoutes, sweep } from "./helpers";

const routes = listRoutes();

/** Landmark, image and overflow facts in one round trip; role locators are slow on pages this size. */
async function layoutFacts(page: Page) {
  return page.evaluate(() => {
    const shown = (element: Element) => {
      const style = getComputedStyle(element);
      if (style.display === "contents") return [...element.children].some(shown);
      const rect = element.getBoundingClientRect();
      return (
        style.display !== "none" &&
        style.visibility !== "hidden" &&
        rect.width > 0 &&
        rect.height > 0
      );
    };
    const visible = (selector: string) => [...document.querySelectorAll(selector)].filter(shown);
    return {
      h1: visible("h1").length,
      main: visible('main, [role="main"]').length,
      banner: visible("header").length,
      contentinfo: visible("footer").length,
      brokenImages: [...document.images]
        .filter(shown)
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.currentSrc || image.src),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    };
  });
}

test.describe("mirrored routes", () => {
  for (const route of routes) {
    test(`${route} renders cleanly`, async ({ page, baseURL, isMobile }) => {
      const audit = auditPage(page, baseURL!);
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await sweep(page);

      const facts = await layoutFacts(page);
      expect(facts.h1, "visible level-1 headings").toBe(1);
      expect(facts.main, "visible main landmarks").toBe(1);
      expect(facts.banner, "visible banners").toBe(1);
      expect(facts.contentinfo, "visible footers").toBe(1);
      expect(facts.brokenImages, "images that failed to load").toEqual([]);
      expect(facts.overflow, "horizontal overflow in px").toBeLessThanOrEqual(isMobile ? 1 : 0);

      await expect(page).toHaveTitle(/.+/);
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{20,}/);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        /max-image-preview:large/,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${siteUrl}${route === "/" ? "" : route}`,
      );
      expectClean(audit);
    });
  }
});

test.describe("edge routes and metadata", () => {
  test("unknown paths return the 404 page", async ({ request }) => {
    const response = await request.get("/nonexistent-route");
    expect(response.status()).toBe(404);
    expect(await response.text()).toContain("Page not found");
  });

  test("literal percent-encoding is rejected", async ({ request }) => {
    expect((await request.get("/%25")).status()).toBe(404);
  });

  test("retired case-study slugs redirect permanently", async ({ request }) => {
    const redirects: [string, string][] = [
      ["/work/dream-wedding", "/work/pawws"],
      ["/work/theishu", "/work/smart-farm-intelligence"],
    ];
    for (const [from, to] of redirects) {
      expect((await request.get(from, { maxRedirects: 0 })).status()).toBe(308);
      const followed = await request.get(from);
      expect(followed.status()).toBe(200);
      expect(new URL(followed.url()).pathname).toBe(to);
    }
  });

  test("sitemap lists exactly the mirrored routes", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      ([, loc]) => new URL(loc ?? "").pathname,
    );
    expect(urls.sort()).toEqual(routes);
  });

  test("robots.txt allows crawling and blocks the form relay", async ({ request }) => {
    const txt = await (await request.get("/robots.txt")).text();
    expect(txt).toContain("Disallow: /_blocked/");
    expect(txt).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
  });

  test("form relay accepts only the two shipped forms, over POST", async ({ request }) => {
    const shipped =
      "/_blocked/api.framer.com/forms/v1/forms/2d8b3385-ef37-4cf4-ad75-9aaa74c1a41b/submit";
    const unknown =
      "/_blocked/api.framer.com/forms/v1/forms/00000000-0000-0000-0000-000000000000/submit";
    expect((await request.get(shipped)).status()).toBe(405);
    expect((await request.post(unknown)).status()).toBe(404);
    expect((await request.post("/_blocked/api.framer.com/anything")).status()).toBe(404);
  });
});

test.describe("security and caching headers", () => {
  test("documents carry the security baseline", async ({ request }) => {
    const headers = (await request.get("/")).headers();
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["strict-transport-security"]).toContain("max-age=63072000");
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["content-security-policy"]).toContain("form-action 'self'");
  });

  test("versioned Framer modules are served as JavaScript", async ({ request }) => {
    const icon = await request.get("/mirror-assets/framer.com/m/phosphor-icons/Plus.js@0.0.57");
    expect(icon.status()).toBe(200);
    expect(icon.headers()["content-type"]).toContain("application/javascript");
  });

  test("bundles revalidate, mirrored media is immutable, own media caches for a day", async ({
    request,
  }) => {
    const range = { headers: { Range: "bytes=0-99" } };
    const bundle = await request.get(
      "/mirror-assets/framerusercontent.com/sites/4Txmcbcepuaft1baxWUW9z/script_main.DDZ_UIif.mjs",
      range,
    );
    expect(bundle.headers()["cache-control"]).toContain("must-revalidate");
    const mirrored = await request.get(
      "/mirror-assets/framerusercontent.com/assets/pv4F5OHhIRQbNLgxE8EMe3KllOY.webp",
      range,
    );
    expect(mirrored.status()).toBe(206);
    expect(mirrored.headers()["cache-control"]).toContain("immutable");
    const own = await request.get("/video/BG-hero.mp4", range);
    expect(own.headers()["cache-control"]).toBe("public, max-age=86400");
  });
});

test.describe("visitor interactions", () => {
  test("FAQ expands and collapses from the question with a keyboard", async ({ page }) => {
    await page.goto("/");
    const question = page.getByRole("button", {
      name: "What kind of clients do you work with?",
      exact: true,
    });
    await question.scrollIntoViewIfNeeded();
    await expect(question).toBeEnabled({ timeout: 30_000 });
    await expect(question).toHaveAttribute("aria-expanded", "false");
    await question.press("Space");
    await expect(question).toHaveAttribute("aria-expanded", "true");
    await question.press("Enter");
    await expect(question).toHaveAttribute("aria-expanded", "false");
  });

  test("theme choice applies and survives a reload", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const button = page.getByRole("button", { name: "Dark mode", exact: true });
    const before = (await html.getAttribute("toggle-theme"))!;
    expect(before).toMatch(/^(dark|light)$/);
    const after = before === "dark" ? "light" : "dark";
    await button.click();
    await expect(html).toHaveAttribute("toggle-theme", after);
    await expect(page.locator("body")).toHaveAttribute("toggle-theme", after);
    await expect(html).toHaveCSS("color-scheme", after);
    await expect(button).toHaveAttribute("aria-pressed", String(after === "dark"));
    await page.reload();
    await expect(html).toHaveAttribute("toggle-theme", after);
    await expect(button).toHaveAttribute("aria-pressed", String(after === "dark"));
  });

  test("skip link moves focus to the visible primary heading", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.locator("a.mirror-skip-link")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  });

  test("navigation loads the destination page in full", async ({ page, isMobile }) => {
    await page.goto("/");
    if (isMobile) await page.locator("details.mirror-mobile-menu summary").click();
    const about = isMobile
      ? page.locator('details.mirror-mobile-menu a[href="/about"]')
      : page.locator('nav[data-framer-name="Nav Menu"] a[href="./about"]');
    await about.click();
    await page.waitForURL("**/about");
    await expect(page).toHaveTitle(/About Meanwhile/);
  });
});

test("mobile menu opens, closes on Escape, and tracks the current page", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "mobile viewport only");
  const menu = page.locator("details.mirror-mobile-menu");
  await page.goto("/");
  await expect(menu.locator('a[aria-current="page"]')).toHaveText("Home");
  await menu.locator("summary").click();
  await expect(menu).toHaveJSProperty("open", true);
  await page.keyboard.press("Escape");
  await expect(menu).toHaveJSProperty("open", false);
  await expect(menu.locator("summary")).toBeFocused();
});

test.describe("contact form", () => {
  const form = 'form:has(select[name="purpose"])';
  const field = (selector: string) => `${selector}:not([aria-hidden="true"])`;

  test("validates, reports failure, keeps input, and succeeds on retry", async ({ page }) => {
    let status = 500;
    const relayed: { method: string; body: string }[] = [];
    // Intercept at the network layer so nothing ever reaches the live Framer relay.
    await page.route("**/_blocked/api.framer.com/**", (route) => {
      relayed.push({ method: route.request().method(), body: route.request().postData() ?? "" });
      return route.fulfill({
        status,
        contentType: "application/json",
        body: status === 200 ? '{"success":true}' : '{"error":"test"}',
      });
    });
    await page.goto("/contact");
    const submit = page.locator(`${form} button[type="submit"][aria-label="Submit inquiry"]`);
    await submit.scrollIntoViewIfNeeded();

    await submit.click();
    await page.waitForTimeout(400);
    expect(relayed, "an empty form must be stopped by validation").toEqual([]);

    const name = page.locator(field(`${form} input[name="name"]`));
    await name.fill("Hà Nội, Αθήνα, Київ");
    await page.locator(field(`${form} input[name="company"]`)).fill("Automated test");
    await page.locator(`${form} select[name="purpose"]`).selectOption("Branding");
    await page.locator(field(`${form} textarea[name="Message"]`)).fill("Local end-to-end test.");
    await submit.click();
    await expect(page.locator("p.mirror-contact-status")).toHaveText(/not sent/i);

    expect(relayed).toHaveLength(1);
    expect(relayed[0]?.method).toBe("POST");
    expect(relayed[0]?.body).toContain("Hà Nội");
    await expect(name).toHaveValue("Hà Nội, Αθήνα, Київ");

    status = 200;
    await page.locator(`${form} button[aria-label="Retry inquiry"]`).click();
    await expect(page.locator("p.mirror-contact-status")).toHaveText(/sent/i);
    expect(relayed).toHaveLength(2);
  });
});
