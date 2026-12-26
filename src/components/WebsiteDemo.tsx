import { Marcellus } from "next/font/google";
import Image from "next/image";

import { websiteDemo } from "@/content/demos";
import { bookingService } from "@/content/services";
import { assetPath } from "@/lib/site";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  preload: false,
});

/** An invented practice with its own look: these colors are not Alcance's. */
export function WebsiteDemo() {
  return (
    <div className="overflow-hidden rounded-[0.9rem] bg-[#f4d6e0] text-[#431229] shadow-[0_2.5rem_5rem_-1.5rem_rgb(0_12_50/0.65)] lg:rounded-r-none">
      <div
        className="flex items-center gap-[0.4rem] bg-white px-4 py-[0.7rem] text-[0.8125rem] text-muted"
        aria-hidden="true"
      >
        <i className="size-[0.6rem] rounded-full bg-[#cfd5df]" />
        <i className="size-[0.6rem] rounded-full bg-[#cfd5df]" />
        <i className="size-[0.6rem] rounded-full bg-[#cfd5df]" />
        <span className="ml-[0.7rem] flex-1 rounded-full bg-[#eef1f5] px-[0.9rem] py-[0.2rem]">
          {websiteDemo.address}
        </span>
      </div>
      <div className="relative min-h-100 px-[1.4rem] pt-[1.4rem] md:min-h-124 md:px-[2.2rem] md:pt-[1.8rem]">
        <p className="flex items-center justify-between leading-none">
          <span className={`${marcellus.className} text-[1.25rem]/none`}>
            {websiteDemo.name}
          </span>
          <small className="hidden gap-[1.05em] text-[0.875rem]/none font-medium md:flex">
            {websiteDemo.menu.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </small>
        </p>
        <p
          className={`${marcellus.className} relative z-1 mt-[1.8rem] mb-[1.2rem] max-w-[9ch] text-[clamp(2rem,1.4rem+2.4vw,3.6rem)]/[1.04] tracking-[-0.01em]`}
        >
          {websiteDemo.headline}
        </p>
        <a
          className="relative z-1 inline-flex min-h-11 items-center rounded-full bg-[#8d1f4f] px-[1.2rem] py-2 text-[0.9375rem] font-semibold text-white hover:bg-[#6f143b] focus-visible:outline-[#431229]"
          href={`#${bookingService.id}`}
        >
          {websiteDemo.action}
        </a>
        <Image
          className="absolute -right-14 bottom-4 w-68 max-w-none md:-right-4 md:bottom-2 md:w-100"
          src={assetPath("/diente.webp")}
          width={700}
          height={788}
          alt=""
        />
      </div>
      <p className="relative flex flex-wrap gap-x-8 gap-y-[0.3rem] bg-[#431229] px-[1.4rem] py-[0.95rem] text-[0.9375rem] text-white">
        <span>{websiteDemo.hours}</span>
        <span>{websiteDemo.street}</span>
      </p>
    </div>
  );
}
