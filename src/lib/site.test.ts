import { expect, test } from "vitest";
import { absoluteUrl, assetPath, BASE_PATH, SITE_ORIGIN } from "./site";

test("the origin has no trailing slash and the base path is empty or starts with one", () => {
  expect(new URL(SITE_ORIGIN).origin).toBe(SITE_ORIGIN);
  expect(BASE_PATH).toMatch(/^(\/[^/]+)?$/);
});

test("asset paths and absolute URLs carry the base path exactly once", () => {
  expect(assetPath("/logo.svg")).toBe(`${BASE_PATH}/logo.svg`);
  expect(absoluteUrl("/og.png")).toBe(`${SITE_ORIGIN}${BASE_PATH}/og.png`);
  expect(absoluteUrl()).toBe(`${SITE_ORIGIN}${BASE_PATH}/`);
});
