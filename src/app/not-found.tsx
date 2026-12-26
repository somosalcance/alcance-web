import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buttonClass } from "@/components/buttonClass";
import { notFound, site } from "@/content/page";
import { assetPath } from "@/lib/site";

export const metadata: Metadata = {
  title: `${notFound.title} | ${site.name}`,
};

export default function NotFound() {
  return (
    <main className="on-dark relative flex min-h-svh flex-col justify-center overflow-hidden bg-night px-gutter py-section text-white">
      <Image
        className="absolute -right-40 -bottom-40 w-108 max-w-none lg:right-0 lg:-bottom-60 lg:w-184"
        src={assetPath("/isotipo-vidrio.webp")}
        width={1100}
        height={1247}
        alt=""
      />
      <div className="relative mx-auto w-full max-w-page">
        <Image
          className="h-[2.1rem] w-[8.637rem]"
          src={assetPath("/logo.svg")}
          width={138}
          height={34}
          alt={site.name}
        />
        <h1 className="mt-12 max-w-[11ch] text-title">{notFound.title}</h1>
        <p className="mt-5 mb-[1.9rem] max-w-108 text-summary text-muted-on-night">
          {notFound.text}
        </p>
        <Link
          className={`${buttonClass} border-transparent bg-blue text-night hover:bg-blue-hover`}
          href="/"
        >
          {notFound.action}
        </Link>
      </div>
    </main>
  );
}
