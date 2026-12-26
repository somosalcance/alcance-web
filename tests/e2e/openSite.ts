import type { Page } from "@playwright/test";

import { absoluteUrl } from "../../src/lib/site";

/** Serves the export from out/ at its real address, without touching the network. Run the build first. */
export async function openSite(page: Page) {
  await page.route("**/*", (route) => {
    const { href } = new URL(route.request().url());
    if (!href.startsWith(absoluteUrl())) return route.abort();
    const { pathname } = new URL(href.replace(absoluteUrl(), "http://out/"));
    return route.fulfill({
      path: `out${pathname.endsWith("/") ? `${pathname}index.html` : pathname}`,
    });
  });
  await page.goto(absoluteUrl());
}
