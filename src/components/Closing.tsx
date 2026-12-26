import Image from "next/image";

import { Actions } from "@/components/Actions";
import { closing } from "@/content/page";
import { assetPath } from "@/lib/site";

export function Closing() {
  return (
    <section className="on-dark relative overflow-hidden bg-night px-gutter pt-section pb-100 text-white lg:py-44">
      <Image
        className="absolute -bottom-28 left-1/2 -ml-54 w-108 max-w-none translate-y-[3.55rem] rotate-[-3.55deg] lg:right-0 lg:-bottom-80 lg:left-auto lg:m-0 lg:w-200 lg:translate-y-[3.15rem] lg:rotate-[-3.15deg]"
        src={assetPath("/isotipo-vidrio-cierre.webp")}
        width={1000}
        height={1115}
        alt=""
      />
      <div className="relative mx-auto max-w-page">
        <h2 className="max-w-[11ch] text-title">{closing.title}</h2>
        <p className="mt-5 mb-[1.9rem] max-w-108 text-[1.1875rem]/[1.45] text-muted-on-night">
          {closing.text}
        </p>
        <Actions />
      </div>
    </section>
  );
}
