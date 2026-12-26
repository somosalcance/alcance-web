import type { ReactNode } from "react";

import { Disclosure } from "@/components/Disclosure";
import { PendingText } from "@/components/PendingText";
import { serviceDetails, type Service } from "@/content/services";

const tones = {
  cobalt: {
    section: "on-dark bg-cobalt text-white",
    muted: "text-muted-on-cobalt",
  },
  cream: { section: "bg-cream", muted: "text-muted" },
  night: {
    section: "on-dark bg-night text-white",
    muted: "text-muted-on-night",
  },
};

const layouts = {
  standard: { grid: "lg:grid-cols-[1fr_1.25fr] lg:gap-20", copy: "", demo: "" },
  /** The demo runs to the right edge of the screen */
  bleed: {
    grid: "lg:grid-cols-[1fr_1.75fr] lg:gap-16",
    copy: "",
    demo: "lg:-mr-gutter",
  },
  demoFirst: {
    grid: "lg:grid-cols-[1.15fr_1fr] lg:gap-20",
    copy: "lg:order-2",
    demo: "",
  },
};

export function ServiceSection({
  service,
  tone,
  layout = "standard",
  children,
}: {
  service: Service;
  tone: keyof typeof tones;
  layout?: keyof typeof layouts;
  children: ReactNode;
}) {
  const { section, muted } = tones[tone];
  const { grid, copy, demo } = layouts[layout];

  return (
    <section
      id={service.id}
      className={`overflow-hidden px-gutter pt-section pb-[clamp(2.5rem,5vw,4rem)] ${section}`}
    >
      <div className="mx-auto max-w-page">
        <div className={`grid gap-11 lg:items-center ${grid}`}>
          <div className={copy}>
            <h3 className="text-title">{service.name}</h3>
            <p className={`mt-5 max-w-108 text-summary ${muted}`}>
              {service.summary}
            </p>
          </div>
          <div className={demo}>
            <span className={`mb-[0.9rem] block text-[0.9375rem] ${muted}`}>
              {service.demoLabel}
            </span>
            {children}
          </div>
        </div>
        <Disclosure
          className="mt-heading border-t"
          summary={serviceDetails.toggle}
        >
          <div className="grid gap-8 pt-3 pb-6 md:grid-cols-3 md:gap-12">
            <DetailList
              title={serviceDetails.included}
              items={service.included}
            />
            <DetailList
              title={serviceDetails.excluded}
              items={service.excluded}
            />
            <DetailList title={serviceDetails.needed} items={service.needed} />
          </div>
        </Disclosure>
      </div>
    </section>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="mb-[0.6rem] text-[1.0625rem] font-semibold">{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item} className="py-[0.4rem] leading-[1.45]">
            <PendingText>{item}</PendingText>
          </li>
        ))}
      </ul>
    </div>
  );
}
