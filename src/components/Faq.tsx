import { Disclosure } from "@/components/Disclosure";
import { PendingText } from "@/components/PendingText";
import { faq } from "@/content/page";

export function Faq() {
  return (
    <section id="preguntas" className="px-gutter py-section">
      <div className="mx-auto grid max-w-page gap-11 lg:grid-cols-[1fr_1.25fr] lg:items-start lg:gap-20">
        <h2 className="text-title">{faq.title}</h2>
        <div>
          {faq.items.map(({ question, answer }) => (
            <Disclosure
              key={question}
              className="border-t border-line last:border-b"
              summary={question}
            >
              <p className="max-w-2xl pb-[1.4rem] text-muted">
                <PendingText>{answer}</PendingText>
              </p>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
}
