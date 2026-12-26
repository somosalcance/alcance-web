import { hero, instagramProfile, site } from "@/content/page";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/site";

const organizationId = absoluteUrl("/#organization");

/** Built from the visible copy, so both always say the same. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      description: hero.lead,
      url: absoluteUrl(),
      logo: absoluteUrl("/logo.svg"),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Salta",
        addressCountry: "AR",
      },
      sameAs: [instagramProfile],
    },
    ...services.map(({ id, name, summary }) => ({
      "@type": "Service",
      "@id": absoluteUrl(`/#${id}`),
      name,
      description: summary,
      url: absoluteUrl(`/#${id}`),
      provider: { "@id": organizationId },
      areaServed: { "@type": "City", name: "Salta" },
    })),
  ],
};
