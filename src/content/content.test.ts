import { expect, test } from "vitest";

import { bookingDemo } from "./demos";
import { header, hero } from "./page";
import { services } from "./services";

test("every demo is labelled as an example", () => {
  for (const label of [
    hero.chat.label,
    ...services.map((service) => service.demoLabel),
  ]) {
    expect(label).toMatch(/^Ejemplo/);
  }
});

test("the booking demo starts on a time its initial day offers", () => {
  const day = bookingDemo.days.find(
    ({ value }) => value === bookingDemo.initialDay,
  );
  expect(day?.times).toContain(bookingDemo.initialTime);
});

test("menu links point to sections of this page", () => {
  for (const { href } of header.menu) expect(href).toMatch(/^#[a-z-]+$/);
});
