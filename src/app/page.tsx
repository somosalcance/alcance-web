import type { Metadata } from "next";

import { About } from "@/components/About";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Method } from "@/components/Method";
import { Problem } from "@/components/Problem";
import { Services } from "@/components/Services";
import { hero, site } from "@/content/page";
import { absoluteUrl } from "@/lib/site";
import { structuredData } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: site.title,
  description: hero.lead,
  alternates: { canonical: absoluteUrl() },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: site.name,
    title: site.title,
    description: hero.lead,
    url: absoluteUrl(),
  },
  twitter: { card: "summary_large_image" },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Problem />
        <Services />
        <Method />
        <About />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
