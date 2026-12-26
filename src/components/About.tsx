import { PendingText } from "@/components/PendingText";
import { about } from "@/content/page";

export function About() {
  return (
    <section id="quienes-somos" className="bg-cream px-gutter py-section">
      <div className="mx-auto grid max-w-page gap-11 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-20">
        <div className="grid min-h-76 place-items-center bg-[#e9e4d8] p-6 text-center lg:min-h-120">
          <p className="mt-[1.1rem] max-w-lg">
            <PendingText>{about.photo}</PendingText>
          </p>
        </div>
        <div>
          <h2 className="text-title">{about.title}</h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-[1.1rem] max-w-lg">
              <PendingText>{paragraph}</PendingText>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
