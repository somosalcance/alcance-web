import { PendingText } from "@/components/PendingText";
import { method } from "@/content/page";

export function Method() {
  return (
    <section id="como-trabajamos" className="px-gutter py-section">
      <div className="mx-auto max-w-page">
        <h2 className="mb-heading text-title">{method.title}</h2>
        <ol className="grid border-t border-night lg:grid-cols-4">
          {method.steps.map(({ title, text }, index) => (
            <li
              key={title}
              className="grid grid-cols-[3.5rem_1fr] border-b border-line py-6 lg:block lg:border-b-0 lg:px-6 lg:pb-0 lg:not-first:border-l lg:first:pl-0"
            >
              <span
                className="row-span-2 text-[2.5rem]/none font-light tracking-[-0.04em] text-cobalt lg:mb-12 lg:block lg:text-[4.5rem]/none"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="text-subtitle">{title}</h3>
              <p className="mt-[0.4rem] text-muted">
                <PendingText>{text}</PendingText>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
