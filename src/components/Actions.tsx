import { links } from "@/content/page";

const button =
  "inline-flex min-h-13.5 items-center justify-center rounded-full border px-[1.6rem] py-3 leading-[1.2] font-semibold transition-colors duration-200 motion-reduce:transition-none max-sm:w-full";

/** The two calls to action, for sections with a night background. */
export function Actions() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        className={`${button} border-transparent bg-blue text-night hover:bg-blue-hover`}
        href={links.assessment.href}
      >
        {links.assessment.label}
      </a>
      <a
        className={`${button} border-outline-night text-white hover:border-white hover:bg-white hover:text-night`}
        href={links.instagram.href}
      >
        {links.instagram.label}
      </a>
    </div>
  );
}
