import { expect, test } from "@playwright/test";
import { auditPage, expectClean, sweep } from "./helpers";

// Runs in every browser engine, including Firefox and WebKit (the Safari engine), so that
// rendering-engine differences surface before visitors meet them.
for (const route of ["/", "/work/smart-farm-intelligence", "/ai-labs", "/contact"]) {
  test(`${route} renders cleanly`, async ({ page, baseURL }) => {
    const audit = auditPage(page, baseURL!);
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await sweep(page);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    expectClean(audit);
  });
}

test("navbar logo fits beside its controls at each breakpoint", async ({ page }) => {
  await page.goto("/work/veo-pos");
  const nav = page.locator('nav[data-framer-name="Nav Menu"]:visible');
  const logo = nav.getByRole("link", { name: "Meanwhile home", exact: true });
  const { width } = page.viewportSize()!;
  const compact = await page.evaluate(
    () => matchMedia("(width < 1200px), (hover: none) and (pointer: coarse)").matches,
  );
  const asset = compact ? /logo%20icon%20%2Bputih\.svg/ : /logo%2Btext%2Bputih\.svg/;
  const nextControl =
    width < 810
      ? nav.getByRole("button", { name: "Dark mode" })
      : nav.locator('a[data-framer-name="home"]');
  await expect(logo.locator(".svgContainer")).toHaveCSS("background-image", asset);
  if (compact) await expect(logo).toHaveCSS("transform", "none");
  await expect(nextControl).toBeVisible();
  const [mark, control] = await Promise.all([logo.boundingBox(), nextControl.boundingBox()]);
  expect(mark!.x + mark!.width).toBeLessThan(control!.x);
});

test("theme toggle and skip link work", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const before = (await html.getAttribute("toggle-theme"))!;
  expect(before).toMatch(/^(dark|light)$/);
  const after = before === "dark" ? "light" : "dark";
  await page.getByRole("button", { name: "Dark mode", exact: true }).click();
  await expect(html).toHaveAttribute("toggle-theme", after);
  await page.reload();
  await expect(html).toHaveAttribute("toggle-theme", after);
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await skipLink.focus();
  await skipLink.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
});

test("contact dropdowns keep native selection and validation", async ({ page }) => {
  const fields = [
    { name: "purpose", initial: "", value: "Branding", required: true },
    { name: "reference", initial: "Select", value: "Word Of Mouth", required: false },
  ];

  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto("/contact");
    await expect(page.locator("html")).toHaveAttribute("toggle-theme", colorScheme);
    const customPicker = await page.evaluate(
      () => CSS.supports("appearance", "base-select") && CSS.supports("selector(::picker(select))"),
    );

    for (const { name, initial, value, required } of fields) {
      const selector = `select[name="${name}"]`;
      const field = page.locator(selector);
      await expect(field).toHaveValue(initial);
      await expect(field).toHaveJSProperty("required", required);
      await expect(field).toHaveCSS("appearance", customPicker ? "base-select" : "none");
      await expect(field).toHaveCSS("min-height", "44px");
      await expect(field).toHaveCSS(
        "color",
        colorScheme === "dark" ? "rgb(189, 189, 189)" : "rgb(82, 82, 82)",
      );

      if (customPicker) {
        const open = page.locator(`${selector}:open`);
        await field.press("Space");
        await expect(open).toHaveCount(1);
        await page.keyboard.press("ArrowDown");
        await page.keyboard.press("Escape");
        await expect(open).toHaveCount(0);
        await expect(field).toBeFocused();
        await expect(field).toHaveValue(initial);

        await field.press("Space");
        await page.keyboard.press("ArrowDown");
        await page.keyboard.press("Enter");
        await expect(open).toHaveCount(0);
      } else {
        await field.selectOption(value);
      }

      await expect(field).toHaveValue(value);
      expect(
        await field.evaluate((element: HTMLSelectElement) =>
          new FormData(element.form!).get(element.name),
        ),
      ).toBe(value);
    }
  }
});
