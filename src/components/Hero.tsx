import Image from "next/image";

import { Actions } from "@/components/Actions";
import { hero } from "@/content/page";
import { assetPath } from "@/lib/site";

const bubble =
  "absolute flex items-center gap-[0.6rem] rounded-[1.25rem] px-[1.15rem] py-[0.85rem] leading-[1.3] font-medium motion-safe:animate-arrive lg:text-lg/[1.3]";
const bubbleShadow = "shadow-[0_1.2rem_2.5rem_-0.6rem_rgb(0_4_16/0.75)]";

export function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-night px-gutter pt-[clamp(1.75rem,5vh,4rem)] text-white lg:flex lg:min-h-[min(52rem,calc(100svh-5rem))] lg:items-center lg:pt-0 lg:pb-16">
      <div className="relative mx-auto max-w-page lg:w-full">
        <div className="lg:relative lg:z-2">
          <h1 className="max-w-[10.5ch] text-hero lg:max-xl:text-[4.4rem]">
            {hero.title}
          </h1>
          <p className="mt-6 mb-[1.9rem] max-w-124 text-lead text-muted-on-night">
            {hero.lead}
          </p>
          <Actions />
        </div>
        <div className="relative -mx-gutter mt-4 h-138 md:max-lg:mx-auto md:max-lg:w-120 lg:absolute lg:top-1/2 lg:-right-12 lg:m-0 lg:h-176 lg:w-184 lg:-translate-y-1/2 lg:max-xl:origin-right lg:max-xl:scale-80">
          <Image
            className="absolute -top-4 left-1/2 -ml-62 w-124 max-w-none lg:top-[-3.2rem] lg:right-0 lg:left-auto lg:m-0 lg:w-184"
            src={assetPath("/isotipo-vidrio.webp")}
            width={1100}
            height={1247}
            alt=""
            loading="eager"
            fetchPriority="high"
          />
          <p
            className={`${bubble} ${bubbleShadow} top-[4.2rem] left-5 rounded-bl-[0.3rem] bg-white text-night [--arrive-delay:0.5s] lg:top-28 lg:left-44`}
          >
            {hero.chat.question}
          </p>
          <p
            className={`${bubble} ${bubbleShadow} top-46 right-5 rounded-br-[0.3rem] bg-cobalt [--arrive-delay:1.3s] lg:top-78 lg:right-16`}
          >
            {hero.chat.answer}
          </p>
          <p
            className={`${bubble} bottom-[7.4rem] left-5 border border-blue bg-night [--arrive-delay:2.1s] lg:bottom-[6.2rem] lg:left-52`}
          >
            <svg
              className="size-[1.25em] flex-none fill-none stroke-current stroke-[1.75] text-blue [stroke-linecap:round] [stroke-linejoin:round]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
            {hero.chat.confirmation}
          </p>
          <p className="absolute bottom-4 left-5 text-[0.9375rem]/[1.3] text-muted-on-night lg:bottom-[-0.6rem] lg:left-52">
            {hero.chat.label}
          </p>
        </div>
      </div>
    </section>
  );
}
