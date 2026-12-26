import { about } from "@/content/page";

export function About() {
  return (
    <section id="quien-soy" className="bg-cream px-gutter py-section">
      <div className="mx-auto grid max-w-page gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <h2 className="text-title">{about.title}</h2>
        <div className="grid max-w-2xl gap-5 text-summary">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
