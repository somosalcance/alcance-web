import type { ReactNode } from "react";

import { Icon } from "@/components/Icon";
import { problem } from "@/content/page";

const row =
  "flex max-w-96 items-center justify-between gap-3 rounded-xl px-4 py-[0.8rem]";

export function Problem() {
  const { messages, absences, listing } = problem;

  return (
    <section className="bg-cream px-gutter py-section">
      <div className="mx-auto max-w-page">
        <h2 className="mb-heading max-w-[13ch] text-title">{problem.title}</h2>
        <div className="grid border-t border-night md:grid-cols-3">
          <Loss title={messages.title} text={messages.text}>
            {messages.sample.map(({ text, unread }) => (
              <div key={text} className={`${row} bg-white text-muted`}>
                <span>{text}</span>
                <span className="inline-grid h-6 min-w-6 place-items-center rounded-full bg-cobalt px-[0.4rem] text-[0.8125rem] font-semibold text-white">
                  {unread}
                </span>
              </div>
            ))}
          </Loss>
          <Loss title={absences.title} text={absences.text}>
            {absences.sample.map(({ text, time, missed }) => (
              <div
                key={time}
                className={`${row} ${missed ? "min-h-[4.6rem] border-[1.5px] border-dashed border-cobalt font-semibold text-cobalt" : "bg-white text-muted"}`}
              >
                <span>{text}</span>
                <span className={missed ? "" : "tabular-nums"}>{time}</span>
              </div>
            ))}
          </Loss>
          <Loss title={listing.title} text={listing.text}>
            <div className="grid gap-[0.55rem] rounded-xl bg-white px-[1.15rem] py-[1.1rem]">
              <b className="text-[1.0625rem]">{listing.sample.name}</b>
              <span className="flex items-center gap-[0.55rem]">
                <Icon>
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="M12 7.5V12l3 2" />
                </Icon>
                <s className="text-muted">{listing.sample.hours}</s>
              </span>
              <span className="flex items-center gap-[0.55rem]">
                <Icon>
                  <path d="M6 3.5h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.500-2 4.500 1.500v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4 5.700 2 2 0 0 1 6 3.500Z" />
                </Icon>
                <s className="text-muted">{listing.sample.phone}</s>
              </span>
            </div>
          </Loss>
        </div>
      </div>
    </section>
  );
}

function Loss({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-line pt-7 pb-9 md:border-b-0 md:px-6 md:pb-0 md:not-first:border-l md:first:pl-0 md:last:pr-0">
      <div
        className="grid content-center gap-2 text-[0.9375rem]/[1.35] md:h-54"
        aria-hidden="true"
      >
        {children}
      </div>
      <h3 className="mt-6 mb-[0.4rem] text-subtitle">{title}</h3>
      <p className="max-w-96 text-muted">{text}</p>
    </div>
  );
}
