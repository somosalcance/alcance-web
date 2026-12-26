import { About } from "@/components/About";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Method } from "@/components/Method";
import { Problem } from "@/components/Problem";
import { Services } from "@/components/Services";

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
    </>
  );
}
