import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** Crawlers only read it at the root of the host, so it has no effect until there is a custom domain. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: ["*", "OAI-SearchBot"], allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
