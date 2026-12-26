import { expect, test } from "vitest";

import { services } from "@/content/services";
import { structuredData } from "@/lib/structuredData";

test("describes the organization and every service, with no pending notes", () => {
  const [organization, ...rest] = structuredData["@graph"];

  expect(organization?.["@type"]).toBe("Organization");
  expect(rest.map((node) => [node.name, node.description])).toEqual(
    services.map(({ name, summary }) => [name, summary]),
  );
  expect(JSON.stringify(structuredData)).not.toContain("[COMPLETAR");
});
