import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { links } from "@/content/page";
import { openSite } from "./openSite";

test.use({ contextOptions: { reducedMotion: "reduce" } });
test.beforeEach(({ page }) => openSite(page));

test("every call to action points to its destination", async ({ page }) => {
  for (const { label, href } of Object.values(links)) {
    const buttons = page.getByRole("link", { name: label });
    await expect(buttons).toHaveCount(2);
    for (const button of await buttons.all()) {
      await expect(button).toHaveAttribute("href", href);
    }
  }
});

test("nothing scrolls sideways", async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(scrollWidth, `at ${width}px`).toBeLessThanOrEqual(width);
  }
});

test("axe finds no errors with the disclosures closed or open", async ({
  page,
}) => {
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  for (const summary of await page.locator("summary").all()) {
    await summary.click();
  }
  await expect(page.locator("details:not([open])")).toHaveCount(0);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("has one h1 and structured data that matches the visible text", async ({
  page,
}) => {
  await expect(page.locator("h1")).toHaveCount(1);

  const json = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  const nodes: { name: string; description: string }[] = JSON.parse(json ?? "")[
    "@graph"
  ];
  expect(nodes).toHaveLength(4);
  for (const { name, description } of nodes) {
    await expect(page.getByText(name).first()).toBeVisible();
    await expect(page.getByText(description, { exact: true })).toBeVisible();
  }
});
