import Image from "next/image";

import { header } from "@/content/page";
import { assetPath } from "@/lib/site";

export function Header() {
  return (
    <>
      <a
        className="absolute -top-20 left-4 z-10 bg-white px-4 py-3 underline focus:top-4"
        href="#contenido"
      >
        {header.skipLink}
      </a>
      <header className="on-dark relative z-3 flex items-center justify-between bg-night px-gutter py-[1.1rem] text-white">
        <a className="inline-flex min-h-11 items-center" href="#contenido">
          <Image
            className="h-[2.1rem] w-[8.637rem]"
            src={assetPath("/logo.svg")}
            width={138}
            height={34}
            alt={header.logoLabel}
            loading="eager"
          />
        </a>
        {/* Small screens keep only the first link */}
        <nav className="flex gap-8" aria-label={header.menuLabel}>
          {header.menu.map(({ href, label }) => (
            <a
              key={href}
              className="inline-flex min-h-11 items-center text-[1rem] hover:text-blue max-lg:not-first:hidden"
              href={href}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}
