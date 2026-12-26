import { expect, test } from "@playwright/test";

import { absoluteUrl } from "@/lib/site";

// Serves the export from out/ at its real address, without touching the network. Run the build first.
test.beforeEach(async ({ page }) => {
  await page.route("**/*", (route) => {
    const { href } = new URL(route.request().url());
    if (!href.startsWith(absoluteUrl())) return route.abort();
    const { pathname } = new URL(href.replace(absoluteUrl(), "http://out/"));
    return route.fulfill({
      path: `out${pathname.endsWith("/") ? `${pathname}index.html` : pathname}`,
    });
  });
  await page.goto(absoluteUrl());
});

test("the booking demo works with the keyboard and resets when the choice changes", async ({
  page,
}) => {
  const result = page.getByRole("status");
  await expect(page.getByRole("radio", { name: "16:45" })).toBeChecked();

  await page.getByRole("radio", { name: "Jue 14" }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("radio", { name: "Mié 13" })).toBeChecked();
  await expect(page.getByRole("radio", { name: "9:45" })).toBeChecked();

  await page.getByRole("button", { name: "Reservar turno" }).press("Enter");
  await expect(result).toHaveText(
    "Turno de ejemplo reservado: miércoles 13 a las 9:45.",
  );

  await page.getByRole("radio", { name: "12:00" }).check({ force: true });
  await expect(result).toHaveText(
    "El paciente recibe la confirmación y vos lo ves en tu agenda.",
  );
});
